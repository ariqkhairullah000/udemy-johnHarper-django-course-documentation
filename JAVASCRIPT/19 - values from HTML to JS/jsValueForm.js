var correctName = "johnUser";
var correctPassword = "john123";

function returnInfo() {
  var nameVar = document.getElementById("nameForm").value;
  var namePass = document.getElementById("passForm").value;

  if (nameVar == correctName && namePass == correctPassword) {
    document.body.style.backgroundColor = "yellow";
    alert("access granted welcome");
  } else {
    document.body.style.backgroundColor = "grey";
    alert("access denied");
  }
}
