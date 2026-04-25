var myCarObject = { colour: "red", maxSpeed: "200 km/h", seats: 2, wheels: 4 };
myCarObject.engineSize = "2L";

function changeText() {
  var value = myCarObject.engineSize;
  document.getElementById("outputText").innerHTML = value;
}
