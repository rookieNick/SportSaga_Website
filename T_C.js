var clicked;
var dropDownActive;

function dropDown(id){

    dropDownActive = !dropDownActive
    
    if(dropDownActive){
        document.getElementById(`${id}`).style.display = "block"
        document.getElementById(`${id}`).style.height = "120px"
    }else{
        document.getElementById(`${id}`).style.display = "none"
        document.getElementById(`${id}`).style.height = "     "
    }

}