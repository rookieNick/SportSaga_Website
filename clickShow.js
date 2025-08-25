

function clickShow (id,arrowId) {

    document.getElementById(arrowId).style.transition = "all 1s ease"; 

    if (document.getElementById(id).style.display == "none")
    {
        document.getElementById(id).style.display = "block";
        document.getElementById(arrowId).style.transform = "rotate(360deg)";
    }
    else
    {
        document.getElementById(id).style.display = "none";
        document.getElementById(arrowId).style.transform = "rotate(180deg)";
    }

    

}