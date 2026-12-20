const postcodePrefixesByCity = {
    "london": [
        "E", "EC", "N", "NW", "SE", "SW", "W", "WC"
    ],

    "manchester": [
        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M11", "M12", "M13", "M14", "M15",
        "M16", "M17", "M18", "M19", "M20", "M21", "M22", "M23", "M24", "M25", "M26", "M27", "M28",
        "M29", "M30", "M31", "M32", "M33", "M34", "M35", "M38", "M40", "M41", "M43", "M44", "M45"
    ],

    "leeds": [
        "LS1", "LS2", "LS3", "LS4", "LS5", "LS6", "LS7", "LS8", "LS9", "LS10",
        "LS11", "LS12", "LS13", "LS14", "LS15", "LS16", "LS17", "LS18", "LS19",
        "LS20", "LS21", "LS22", "LS23", "LS24", "LS25", "LS26", "LS27", "LS28", "LS29"
    ],

    "liverpool": [
        "L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9",
        "L10", "L11", "L12", "L13", "L14", "L15", "L16", "L17", "L18", "L19",
        "L20", "L21", "L22", "L23", "L24", "L25", "L26", "L27", "L28", "L29",
        "L30", "L31", "L32", "L33", "L34", "L35", "L36", "L37", "L38", "L39",
        "L40"
    ],

    "birmingham": [
        "B1", "B2", "B3", "B4", "B5", "B6", "B7", "B8", "B9",
        "B10", "B11", "B12", "B13", "B14", "B15", "B16", "B17", "B18", "B19",
        "B20", "B21", "B22", "B23", "B24", "B25", "B26", "B27", "B28", "B29",
        "B30", "B31", "B32", "B33", "B34", "B35", "B36", "B37", "B38", "B40",
        "B42", "B43", "B44", "B45", "B46", "B47", "B48", "B49", "B50", "B60",
        "B61", "B62", "B63", "B64", "B65", "B66", "B67", "B68", "B69", "B70",
        "B71", "B72", "B73", "B74", "B75", "B76", "B77", "B78", "B79"
    ],

    "bristol": [
        "BS1", "BS2", "BS3", "BS4", "BS5", "BS6", "BS7", "BS8", "BS9",
        "BS10", "BS11", "BS13", "BS14", "BS15", "BS16", "BS20", "BS21", "BS22",
        "BS23", "BS24", "BS30", "BS31", "BS32", "BS34", "BS35", "BS36", "BS37",
        "BS39", "BS40", "BS41", "BS48", "BS49"
    ]
};

function extractPostcodeAreaLetters(postcodeText) {
    const areaLetterMatch = postcodeText.match(/^[A-Z]+/);
    return areaLetterMatch ? areaLetterMatch[0] : "";
}

function findCityKeyForSearchInput(searchInput, restaurantsByCity) {
    const normalisedSearchInput = searchInput.trim().toUpperCase();
    const cityName = normalisedSearchInput.toLowerCase();

    if (restaurantsByCity[cityName]) {
        return cityName;
    }

    if (!/\d/.test(normalisedSearchInput)) {
        return null;
    }

    const searchAreaLetters = extractPostcodeAreaLetters(normalisedSearchInput);
    for (const [city, prefixes] of Object.entries(postcodePrefixesByCity)) {
        const postcodeMatchesCity = prefixes.some(prefix =>
            normalisedSearchInput.startsWith(prefix) &&
            extractPostcodeAreaLetters(prefix) === searchAreaLetters
        );
        if (postcodeMatchesCity) {
            return city;
        }
    }

    return null;
}

function showRestaurantsForSearchInput(searchInput, restaurantsByCity, resultElement) {
    const cityKey = findCityKeyForSearchInput(searchInput, restaurantsByCity);

    if (cityKey && restaurantsByCity[cityKey]) {
        resultElement.innerHTML = restaurantsByCity[cityKey];
        return;
    }

    const noResultsParagraph = document.createElement("p");
    noResultsParagraph.textContent = `No restaurants found for "${searchInput.trim().toUpperCase()}"`;
    resultElement.replaceChildren(noResultsParagraph);
}

if (typeof module !== "undefined") {
    module.exports = { postcodePrefixesByCity, extractPostcodeAreaLetters, findCityKeyForSearchInput };
}
