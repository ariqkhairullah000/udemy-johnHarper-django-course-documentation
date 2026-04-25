function calculateBill() {
  var billAmount = document.getElementById("inputBill").value;
  var splitBill = document.getElementById("splitBill").value;
  var serviceRate = document.getElementById("ServiceQual").value;

  var totalBill = (billAmount * serviceRate) / splitBill;
  document.getElementById("messageTotalBill").innerHTML = "Tip amount: " + totalBill;
}
