var value = 0;
var colorArr = ["#A98B76", "#BFA28C", "#F3E4C9", "#BABF94"];

function addNumber() {
  value += 1;
  document.getElementById("text").innerHTML = "The number is : " + value;
  document.body.style.backgroundColor = colorArr[value - 1];
}

function minusNumber() {
  value -= 1;
  document.getElementById("text").innerHTML = "The number is : " + value;
  document.body.style.backgroundColor = colorArr[value - 1];
}
