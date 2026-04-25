$("#firstP").click(function () {
  $("body").css("background-color", "green");
});

$("#secondP").hover(function () {
  $(this).css("font-size", "20px");
});

$("#thirdP").mouseleave(function () {
  $("p").css("direction", "rtl");
});

$(".input").keydown(function () {
  $("p").html("You are typing");
});
