userInput = document.getElementById("input").value;

document.getElementById("input").addEventListener("keydown", function (e) {
  if (e.key == "Enter") {
    if (!userInput) {
      document.getElementById("message").innerHTML = "Terjadi Perubahan";
    }
  }
});

/*
 ini menggunakan logic gate NOT operator dalam Javascript

 Tanda ! digunakan untuk membalik nilai boolean 
 jadi :
 !true = false
 !false = true

 kegunaan utama nya adalah adanya konsep penting :truthy & falsy

 Nilai berikut akan dianggap false:
 " "  (string kosong)
 0
 null
 undefined
 NaN (not a number)

*/
