import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const phpIsInstalled = spawnSync("php", ["--version"]).status === 0;
const emailConfigExists = existsSync(join(projectRoot, "config", "email_config.php"));
const skipReasonWithoutPhp = phpIsInstalled ? false : "php is not installed";

let phpServerProcess;
let phpServerBaseUrl;

function findFreeLocalPort() {
    return new Promise((resolvePort, rejectPort) => {
        const probeServer = createServer();
        probeServer.once("error", rejectPort);
        probeServer.listen(0, "127.0.0.1", () => {
            const { port } = probeServer.address();
            probeServer.close(() => resolvePort(port));
        });
    });
}

async function waitForServerToAcceptRequests(baseUrl) {
    for (let attempt = 0; attempt < 50; attempt++) {
        try {
            await fetch(baseUrl);
            return;
        } catch {
            await new Promise(resolveDelay => setTimeout(resolveDelay, 100));
        }
    }
    throw new Error(`PHP server at ${baseUrl} did not start`);
}

function postFormFields(path, formFields) {
    return fetch(`${phpServerBaseUrl}/${path}`, {
        method: "POST",
        body: new URLSearchParams(formFields)
    });
}

before(async () => {
    if (!phpIsInstalled) {
        return;
    }
    const port = await findFreeLocalPort();
    phpServerBaseUrl = `http://127.0.0.1:${port}`;
    phpServerProcess = spawn("php", ["-S", `127.0.0.1:${port}`, "-t", "public"], {
        cwd: projectRoot,
        stdio: "ignore"
    });
    await waitForServerToAcceptRequests(phpServerBaseUrl);
});

after(() => {
    phpServerProcess?.kill();
});

test("subscribe-newsletter.php accepts a Gmail address", { skip: skipReasonWithoutPhp }, async () => {
    const response = await postFormFields("api/subscribe-newsletter.php", { emailAddress: "diner@gmail.com" });
    assert.equal(response.status, 200);
    assert.match(await response.text(), /Thanks for signing up.*diner@gmail\.com/);
});

test("subscribe-newsletter.php rejects other email domains", { skip: skipReasonWithoutPhp }, async () => {
    const response = await postFormFields("api/subscribe-newsletter.php", { emailAddress: "diner@example.com" });
    assert.match(await response.text(), /Only Gmail, Outlook & Hotmail addresses are allowed/);
});

test("subscribe-newsletter.php rejects an invalid email address", { skip: skipReasonWithoutPhp }, async () => {
    const response = await postFormFields("api/subscribe-newsletter.php", { emailAddress: "not-an-email" });
    assert.match(await response.text(), /Please enter a valid email address/);
});

test("subscribe-newsletter.php rejects a GET request", { skip: skipReasonWithoutPhp }, async () => {
    const response = await fetch(`${phpServerBaseUrl}/api/subscribe-newsletter.php`);
    assert.match(await response.text(), /Invalid request!/);
});

test("send-booking-email.php rejects a GET request", { skip: skipReasonWithoutPhp }, async () => {
    const response = await fetch(`${phpServerBaseUrl}/api/send-booking-email.php`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /Invalid request\./);
});

test(
    "send-booking-email.php loads PHPMailer and reports a missing email configuration",
    { skip: !phpIsInstalled ? "php is not installed" : emailConfigExists ? "config/email_config.php exists, so this request would send a real email" : false },
    async () => {
        const response = await postFormFields("api/send-booking-email.php", {
            firstname: "Test",
            lastname: "Diner",
            email: "diner@example.com",
            restaurant: "London",
            date: "Mon Jan 05 2027",
            time: "19:00",
            guests: "2"
        });
        assert.equal(response.status, 200);
        assert.match(await response.text(), /error sending your booking confirmation/);
    }
);
