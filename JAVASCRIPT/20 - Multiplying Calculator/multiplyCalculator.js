function outputButton() {
  var firstValue = document.getElementById("firstNumber").value;
  var secondValue = document.getElementById("secondNumber").value;

  var outputValue = firstValue * secondValue;
  document.getElementById("textOutput").innerHTML = "your output is: " + outputValue;
}
