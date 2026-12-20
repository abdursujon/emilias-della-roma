import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const {
    postcodePrefixesByCity,
    extractPostcodeAreaLetters,
    findCityKeyForSearchInput
} = require("../public/js/location-search.js");

const restaurantsByCity = Object.fromEntries(
    Object.keys(postcodePrefixesByCity).map(city => [city, `<p>${city}</p>`])
);

test("a city name matches regardless of case and surrounding spaces", () => {
    assert.equal(findCityKeyForSearchInput("London", restaurantsByCity), "london");
    assert.equal(findCityKeyForSearchInput("  MANCHESTER ", restaurantsByCity), "manchester");
});

test("a known postcode maps to its city", () => {
    const expectedCityByPostcode = {
        "W1B 3AG": "london",
        "EC1A 1BB": "london",
        "SW1A 1AA": "london",
        "M1 1AE": "manchester",
        "LS1 4AP": "leeds",
        "L1 8JQ": "liverpool",
        "B1 1BB": "birmingham",
        "BS1 3BF": "bristol"
    };
    for (const [postcode, expectedCity] of Object.entries(expectedCityByPostcode)) {
        assert.equal(findCityKeyForSearchInput(postcode, restaurantsByCity), expectedCity, postcode);
    }
});

test("a lowercase postcode is matched", () => {
    assert.equal(findCityKeyForSearchInput("bs1 3bf", restaurantsByCity), "bristol");
});

test("postcodes that only share the first letter of a London area do not match London", () => {
    for (const postcode of ["EH1 1YZ", "EX1 1AA", "NE1 4ST", "NG1 5FS", "WA1 1AA", "WV1 1AA"]) {
        assert.equal(findCityKeyForSearchInput(postcode, restaurantsByCity), null, postcode);
    }
});

test("a Bristol postcode is not matched to Birmingham, and a Leeds postcode is not matched to Liverpool", () => {
    assert.equal(findCityKeyForSearchInput("BS2 0AA", restaurantsByCity), "bristol");
    assert.equal(findCityKeyForSearchInput("LS2 9JT", restaurantsByCity), "leeds");
});

test("an unknown city or text without digits returns null", () => {
    assert.equal(findCityKeyForSearchInput("Paris", restaurantsByCity), null);
    assert.equal(findCityKeyForSearchInput("", restaurantsByCity), null);
});

test("extractPostcodeAreaLetters returns the leading letters of a postcode", () => {
    assert.equal(extractPostcodeAreaLetters("EC1A 1BB"), "EC");
    assert.equal(extractPostcodeAreaLetters("M1 1AE"), "M");
    assert.equal(extractPostcodeAreaLetters("123"), "");
});
