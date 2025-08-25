function changeColor1() {
    document.getElementById("breathable").style.backgroundColor = "#23E3C9";
    document.getElementById("stretchable").style.backgroundColor = "white";
    document.getElementById("water_resistant").style.backgroundColor = "white";

    document.getElementById("breathable").style.transition = "all .5s";
}
function changeColor2() {
    document.getElementById("breathable").style.backgroundColor = "white";
    document.getElementById("stretchable").style.backgroundColor = "#23E3C9";
    document.getElementById("water_resistant").style.backgroundColor = "white";

    document.getElementById("stretchable").style.transition = "all .5s";
}
function changeColor3() {
    document.getElementById("breathable").style.backgroundColor = "white";
    document.getElementById("stretchable").style.backgroundColor = "white";
    document.getElementById("water_resistant").style.backgroundColor = "#23E3C9";

    document.getElementById("water_resistant").style.transition = "all .5s";
}