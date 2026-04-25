var hour = new Date().getHours();

if (hour > 6 && hour < 13) {
  document.getElementById("message").innerHTML = "Good Morning";
  document.body.style.backgroundColor = "yellow";
  document.getElementById("myImages").src = "../../img/morning.png";
} else if (hour > 13 && hour < 19) {
  document.getElementById("message").innerHTML = "Good Evening";
  document.body.style.backgroundColor = "orange";
  document.getElementById("myImages").src = "../../img/evening.jpg";
} else {
  document.getElementById("message").innerHTML = "Good Night";
  document.body.style.backgroundColor = "blue";
  document.getElementById("myImages").src = "../../img/night.png";
}
