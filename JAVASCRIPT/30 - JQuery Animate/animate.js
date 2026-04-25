$(".box").animate({ height: "250px", width: "500px", opacity: 1 }, 1000);

$(".box").click(function () {
  $(this).animate(
    {
      left: "350px",
      top: "500px",
      height: "30px",
      width: "60px",
    },
    900,
  );
});

$(".box2").hover(function () {
  $(this).animate(
    {
      left: "100px",
      top: "200px",
      opacity: 1,
    },
    1000,
  );
});
