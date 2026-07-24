// demo shop checkout logic (shared: served into the page by server.js and
// unit-usable from node)
var UNIT_PRICE = 5.0;

function checkoutTotal(quantity) {
  // BUG: total ignores quantity
  return UNIT_PRICE;
}

if (typeof module !== "undefined") module.exports = { UNIT_PRICE, checkoutTotal };
