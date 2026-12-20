import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publishDirectory = join(projectRoot, "public");

function listFilesWithExtension(directory, extension) {
    return readdirSync(directory)
        .filter(fileName => fileName.endsWith(extension))
        .map(fileName => join(directory, fileName));
}

function isExternalOrEmptyReference(reference) {
    return reference === "" || /^(https?:|mailto:|tel:|data:|#)/.test(reference);
}

function resolveReferenceToPublishedFile(reference, referencingDirectory) {
    const pathWithoutQueryOrFragment = decodeURI(reference.split(/[?#]/)[0]);
    const resolvedPath = pathWithoutQueryOrFragment.startsWith("/")
        ? join(publishDirectory, pathWithoutQueryOrFragment)
        : resolve(referencingDirectory, pathWithoutQueryOrFragment);
    const pathInsidePublishDirectory = relative(publishDirectory, resolvedPath);
    if (pathInsidePublishDirectory.startsWith("..")) {
        return join(publishDirectory, pathInsidePublishDirectory.replace(/^(\.\.[\\/])+/, ""));
    }
    return resolvedPath;
}

function collectMatches(text, pattern) {
    return [...text.matchAll(pattern)].map(match => match[1]);
}

const htmlPages = listFilesWithExtension(publishDirectory, ".html");
const stylesheets = listFilesWithExtension(join(publishDirectory, "css"), ".css");
const scripts = listFilesWithExtension(join(publishDirectory, "js"), ".js");

test("netlify.toml publishes only the public directory", () => {
    const netlifyConfiguration = readFileSync(join(projectRoot, "netlify.toml"), "utf8");
    assert.match(netlifyConfiguration, /^\s*publish\s*=\s*"public"\s*$/m);
});

test("the publish directory contains the six site pages", () => {
    const pageNames = htmlPages.map(pagePath => relative(publishDirectory, pagePath)).sort();
    assert.deepEqual(pageNames, [
        "booking.html", "contact.html", "gallery.html", "index.html", "locations.html", "menu.html"
    ]);
});

test("private and tooling files are not inside the publish directory", () => {
    const forbiddenPaths = [".idea", ".vscode", "config", ".env", "README.md", "lib", "netlify.toml", "tests"];
    const publishedForbiddenPaths = forbiddenPaths.filter(path => existsSync(join(publishDirectory, path)));
    assert.deepEqual(publishedForbiddenPaths, []);
});

for (const pagePath of htmlPages) {
    const pageName = relative(publishDirectory, pagePath);

    test(`${pageName}: every local href, src and form action resolves to a published file`, () => {
        const pageHtml = readFileSync(pagePath, "utf8");
        const localReferences = collectMatches(pageHtml, /(?:href|src|action)="([^"]*)"/g)
            .filter(reference => !isExternalOrEmptyReference(reference));
        const missingReferences = localReferences.filter(reference =>
            !existsSync(resolveReferenceToPublishedFile(reference, publishDirectory)));
        assert.deepEqual(missingReferences, []);
    });

    test(`${pageName}: declares a language and a title`, () => {
        const pageHtml = readFileSync(pagePath, "utf8");
        assert.match(pageHtml, /<html lang="[a-z]{2}">/);
        assert.match(pageHtml, /<title>[^<]+<\/title>/);
    });
}

test("form actions point at PHP handlers inside public/api", () => {
    const formActions = htmlPages.flatMap(pagePath =>
        collectMatches(readFileSync(pagePath, "utf8"), /<form[^>]*action="([^"]+)"/g));
    const scriptFormActions = scripts.flatMap(scriptPath =>
        collectMatches(readFileSync(scriptPath, "utf8"), /<form[^>]*action="([^"]+)"/g));
    const allFormActions = [...formActions, ...scriptFormActions];

    assert.ok(allFormActions.length > 0);
    for (const formAction of allFormActions) {
        assert.match(formAction, /^api\/[a-z-]+\.php$/);
        assert.ok(existsSync(join(publishDirectory, formAction)), `${formAction} does not exist`);
    }
});

test("every url() in the stylesheets resolves to a published file", () => {
    const missingStylesheetReferences = stylesheets.flatMap(stylesheetPath =>
        collectMatches(readFileSync(stylesheetPath, "utf8"), /url\(\s*["']?([^"')]+)["']?\s*\)/g)
            .filter(reference => !isExternalOrEmptyReference(reference))
            .filter(reference => !existsSync(resolveReferenceToPublishedFile(reference, dirname(stylesheetPath))))
            .map(reference => `${relative(publishDirectory, stylesheetPath)}: ${reference}`));
    assert.deepEqual(missingStylesheetReferences, []);
});

test("every image path inside the scripts resolves to a published file", () => {
    const missingScriptReferences = scripts.flatMap(scriptPath =>
        collectMatches(readFileSync(scriptPath, "utf8"), /(?:src="|\.src = ")([^"$]+)"/g)
            .filter(reference => !isExternalOrEmptyReference(reference))
            .filter(reference => !existsSync(resolveReferenceToPublishedFile(reference, publishDirectory)))
            .map(reference => `${relative(publishDirectory, scriptPath)}: ${reference}`));
    assert.deepEqual(missingScriptReferences, []);
});

for (const scriptPath of scripts) {
    test(`${relative(publishDirectory, scriptPath)}: parses as a browser script`, () => {
        assert.doesNotThrow(() => new vm.Script(readFileSync(scriptPath, "utf8"), { filename: scriptPath }));
    });
}

test("pages that use the location search load location-search.js before the script that calls it", () => {
    const pagesWithLocationSearch = { "index.html": "js/index.js", "locations.html": "js/location.js" };
    for (const [pageName, callingScript] of Object.entries(pagesWithLocationSearch)) {
        const scriptSources = collectMatches(
            readFileSync(join(publishDirectory, pageName), "utf8"), /<script src="([^"]+)"/g);
        const sharedScriptPosition = scriptSources.indexOf("js/location-search.js");
        const callingScriptPosition = scriptSources.indexOf(callingScript);
        assert.ok(sharedScriptPosition !== -1, `${pageName} does not load js/location-search.js`);
        assert.ok(sharedScriptPosition < callingScriptPosition, `${pageName} loads ${callingScript} first`);
    }
});
