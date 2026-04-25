var nameVar = "bariqUser";
var passVar = "bariq123";
var moneyVar = 20;

function verifFunc() {
  var nameInput = document.getElementById("nameInput").value;
  var passInput = document.getElementById("passInput").value;
  var moneyInput = document.getElementById("moneyInput").value;
  var newMoney = moneyVar - moneyInput;

  if (nameInput != nameVar) {
    document.getElementById("messageText").innerHTML = "Incorrect name. Try again!";
  } else if (passInput != passVar) {
    document.getElementById("messageText").innerHTML = "incorrect password. Try again!";
  } else if (moneyInput > moneyVar) {
    document.getElementById("messageText").innerHTML = "insufficient funds";
  } else {
    document.getElementById("messageText").innerHTML = "Withdrawal Success!, Your Current Balance is : " + newMoney;
  }
}
