function IfElse() {
  var personAge = 12;

  if (personAge > 16) {
    alert("You are allowed to drive!");
  } else {
    alert("You are too young!");
  }
}

function passwordChecker() {
  var correctPaswword = "password123";
  var attemptedPassword = "password123";

  if (correctPaswword == attemptedPassword) {
    alert("Access Granted!");
  } else {
    alert("Access Denied");
  }
}
