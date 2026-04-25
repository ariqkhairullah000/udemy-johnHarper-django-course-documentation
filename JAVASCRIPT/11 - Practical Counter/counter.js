var value = 0;

function addNumber() {
  value += 1;
  document.getElementById("text").innerHTML = "Count :" + value;
}

function substractNumber() {
  value -= 1;
  document.getElementById("text").innerHTML = "Count :" + value;
}
