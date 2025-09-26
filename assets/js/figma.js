// ${}
$(document).ready(function () {
    $(".hangburger").click(function () {
        $(".header-top").toggleClass("active");
    });
});
$(document).ready(function () {
    $(".close").click(function () {
        $(".header-top").removeClass("active");
    });
})