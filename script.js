function calculate() {
  const buyPrice = Number(document.getElementById("buyPrice").value);
  const sellPrice = Number(document.getElementById("sellPrice").value);
  const amount = Number(document.getElementById("amount").value);
  const fee = Number(document.getElementById("fee").value);

  const valuesAreFinite = [buyPrice, sellPrice, amount, fee].every(Number.isFinite);
  const valuesAreValid =
    buyPrice > 0 &&
    sellPrice >= 0 &&
    amount > 0 &&
    fee >= 0 &&
    fee <= 100;

  if (!valuesAreFinite || !valuesAreValid) {
    alert("Enter a buy price above zero, a sell price of zero or more, an amount above zero, and a fee between 0% and 100%.");
    return;
  }

  const investment = buyPrice * amount;
  const sellValue = sellPrice * amount;
  const grossProfit = sellValue - investment;
  const fees = (investment + sellValue) * (fee / 100);

  const pnl = grossProfit - fees;
  const roi = (pnl / investment) * 100;

  document.getElementById("investment").textContent =
    `$${investment.toFixed(2)}`;

  document.getElementById("pnl").textContent =
    `${pnl >= 0 ? "+" : ""}$${pnl.toFixed(2)}`;

  document.getElementById("roi").textContent =
    `${roi >= 0 ? "+" : ""}${roi.toFixed(2)}%`;

  document.getElementById("result").classList.remove("hidden");
}
