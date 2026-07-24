// Tiny dependency-free web server for the demo shop. `npm start` and open /.
const http = require("http");
const { readFileSync } = require("fs");
const path = require("path");

const checkoutSource = () => readFileSync(path.join(__dirname, "src", "checkout.js"), "utf8");

const page = () => `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Acme Supplies</title>
<style>body{font-family:sans-serif;max-width:640px;margin:40px auto;padding:0 16px}
section{border:1px solid #ddd;border-radius:8px;padding:16px;margin:16px 0}</style>
</head>
<body>
<h1>Acme Supplies</h1>
<p>The demo shop, served from this repository.</p>
<section>
  <h2>Checkout</h2>
  <p>Quantity <input id="qty" data-testid="qty-input" type="number" min="1" max="99" value="1">
     <span>× <span data-testid="unit-price">$5.00</span> =</span>
     <strong data-testid="total">$5.00</strong></p>
  <p>Promo code <input id="promo" data-testid="promo-input" placeholder="e.g. SAVE10">
     <button data-testid="apply-promo">Apply</button></p>
  <p data-testid="promo-status" hidden></p>
  <p><button data-testid="checkout-button">Checkout</button></p>
  <p data-testid="confirmation" hidden>Order placed — thank you!</p>
</section>
<script>
${checkoutSource()}
</script>
<script>
var $ = function (id) { return document.querySelector('[data-testid="' + id + '"]'); };
var discount = 0;
function render() {
  var qty = Math.max(1, Number($("qty-input").value) || 1);
  var total = checkoutTotal(qty) * (1 - discount);
  $("total").textContent = "$" + total.toFixed(2);
}
$("qty-input").addEventListener("input", render);
$("apply-promo").addEventListener("click", function () {
  var code = $("promo-input").value.trim().toUpperCase();
  discount = code === "SAVE10" ? 0.1 : 0;
  var status = $("promo-status");
  status.hidden = false;
  status.textContent = discount ? "SAVE10 applied — 10% off." : "Unknown promo code.";
  render();
});
$("checkout-button").addEventListener("click", function () {
  $("confirmation").hidden = false;
});
render();
</script>
</body>
</html>`;

const server = http.createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  res.end(page());
});
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`demo shop on http://localhost:${port}`));
