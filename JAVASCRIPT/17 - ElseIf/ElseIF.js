var age = 12;

function ageChecker() {
  if (age <= 10) {
    document.getElementById("ageV").innerHTML = "Youre too young";
    document.body.style.backgroundColor = "red";
  } else if (age > 11 && age < 20) {
    document.getElementById("ageV").innerHTML = "Youre in the right age";
    document.body.style.backgroundColor = "blue";
  } else {
    document.getElementById("ageV").innerHTML = "Youre in the right age";
    document.body.style.backgroundColor = "green";
  }
}
