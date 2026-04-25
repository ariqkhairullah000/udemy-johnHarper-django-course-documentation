function changeText() {
  var myArray = ["England", "Spain", "France", "Germany", 0, 9];
  var arrValue = myArray.pop();
  document.getElementById("text1").innerHTML = "Array Avalible : " + myArray;
  document.getElementById("text2").innerHTML = arrValue;
}
