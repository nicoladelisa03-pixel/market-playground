function calculateNoPrice(yesPrice) {
    return 100 - yesPrice;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateNoPrice };
}
