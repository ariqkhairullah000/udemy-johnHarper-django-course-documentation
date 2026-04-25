var cars = ["BMW", "voivo", "saab", "Ford", "Flat", "Audi", "Fortuner"];
var text = "";

for (i = 0; i < cars.length; i++) {
  text += cars[i] + "<br> ";

  document.getElementById("availableCars").innerHTML = text;
}
