let gameStart = false;

function resetColor() {
  document.getElementById("easyDiff").style.backgroundColor = "black";
  document.getElementById("mediumDiff").style.backgroundColor = "black";
  document.getElementById("hardDiff").style.backgroundColor = "black";
}

function easyDiff() {
  resetColor();
  guessNumber = Math.floor(Math.random() * 10) + 1;
  gameStart = true;
  document.getElementById("easyDiff").style.backgroundColor = "red";
  document.getElementById("topP").innerHTML = "1 to 10";
}
function mediumDiff() {
  resetColor();
  guessNumber = Math.floor(Math.random() * 100) + 1;
  gameStart = true;
  document.getElementById("mediumDiff").style.backgroundColor = "red";
  document.getElementById("topP").innerHTML = "1 to 100";
}
function hardDiff() {
  resetColor();
  guessNumber = Math.floor(Math.random() * 1000) + 1;
  gameStart = true;
  document.getElementById("hardDiff").style.backgroundColor = "red";
  document.getElementById("topP").innerHTML = "1 to 1000";
}

userInput = document.getElementById("userInput").value;

document.getElementById("userInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    if (!gameStart) {
      document.getElementById("bottomP").innerHTML = "Pilih difficulty dulu!";
      return;
    }

    let userInput = Number(document.getElementById("userInput").value);

    if (!userInput) {
      document.getElementById("bottomP").innerHTML = "Please check your input";
      return;
    }

    if (userInput == guessNumber) {
      document.getElementById("bottomP").innerHTML = "Congrats you won!";
      document.getElementById("bottomBP").innerHTML = "The Right Number is: " + guessNumber;
    } else if (userInput < guessNumber) {
      document.getElementById("bottomP").innerHTML = "You guess too low!";
    } else if (userInput > guessNumber) {
      document.getElementById("bottomP").innerHTML = "You guess too high!";
    }

    document.getElementById("userInput").value = "";
  }
});
