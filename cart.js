// check if cart has at least one item
function checkCart() {
    if (localStorage.getItem("productQuantity1") > 0 || localStorage.getItem("productQuantity2") > 0 || localStorage.getItem("productQuantity3") > 0 || localStorage.getItem("productQuantity4") > 0 || localStorage.getItem("productQuantity5") > 0 || localStorage.getItem("productQuantity6") > 0 || localStorage.getItem("productQuantity7") > 0 || localStorage.getItem("productQuantity8") > 0 || localStorage.getItem("productQuantity9") > 0)
    {
        return true;
    }
    else
    {
        alert("Please add to cart at least one item");
        return false;
    }

}

if (localStorage.getItem("loginName") == null && localStorage.getItem("loginPassword") == null){
    localStorage.setItem("haveLogin", "no");
}

if(localStorage.getItem("newAccount") == null && localStorage.getItem("profileName") == null){
    localStorage.setItem("haveLogin", "no");
}

if((localStorage.getItem("signUpName") == null && localStorage.getItem("signUpPassword") == null) || (localStorage.getItem("signUpName") == "null" && localStorage.getItem("signUpPassword") == "null")){
    localStorage.setItem("haveLogin", "no");
}


//signup  if no newAccount and profileName logout also can add to cart
if(localStorage.getItem("signUpName") != null && localStorage.getItem("signUpPassword") != null && localStorage.getItem("newAccount") != null && localStorage.getItem("profileName") != null){
    localStorage.setItem("haveLogin", "yes");
}

//login for admin
else if(localStorage.getItem("loginName") != null && localStorage.getItem("loginPassword") != null){
    localStorage.setItem("haveLogin", "yes");
}


/*store value in local storage after clicking add to cart (only after login or sign up)*/

    function addCart1 () {
        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name1 = document.getElementById("name1").innerHTML;
            var quantity1 = document.getElementById("quantity1").value;
            var price1 = document.getElementById("price1").innerHTML;
            var size1 = document.querySelector('input[name="size1"]:checked').value;

            localStorage.setItem("productName1",name1);
            localStorage.setItem("productQuantity1",quantity1);
            localStorage.setItem("productPrice1",price1);
            localStorage.setItem("productSize1",size1);

            window.alert("Added to cart"); 
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";   
        }

    }

    function addCart2 (){
        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name2 = document.getElementById("name2").innerHTML;
            var quantity2 = document.getElementById("quantity2").value;
            var price2 = document.getElementById("price2").innerHTML;
            var size2 = document.querySelector('input[name="size2"]:checked').value;
    
            localStorage.setItem("productName2",name2);
            localStorage.setItem("productQuantity2",quantity2);
            localStorage.setItem("productPrice2",price2);
            localStorage.setItem("productSize2",size2);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart3 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name3 = document.getElementById("name3").innerHTML;
            var quantity3 = document.getElementById("quantity3").value;
            var price3 = document.getElementById("price3").innerHTML;
            var size3 = document.querySelector('input[name="size3"]:checked').value;
    
            localStorage.setItem("productName3",name3);
            localStorage.setItem("productQuantity3",quantity3);
            localStorage.setItem("productPrice3",price3);
            localStorage.setItem("productSize3",size3);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart4 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name4 = document.getElementById("name4").innerHTML;
            var quantity4 = document.getElementById("quantity4").value;
            var price4 = document.getElementById("price4").innerHTML;
            var size4 = document.querySelector('input[name="size4"]:checked').value;
    
            localStorage.setItem("productName4",name4);
            localStorage.setItem("productQuantity4",quantity4);
            localStorage.setItem("productPrice4",price4);
            localStorage.setItem("productSize4",size4);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart5 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name5 = document.getElementById("name5").innerHTML;
            var quantity5 = document.getElementById("quantity5").value;
            var price5 = document.getElementById("price5").innerHTML;
            var size5 = document.querySelector('input[name="size5"]:checked').value;
    
            localStorage.setItem("productName5",name5);
            localStorage.setItem("productQuantity5",quantity5);
            localStorage.setItem("productPrice5",price5);
            localStorage.setItem("productSize5",size5);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart6 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name6 = document.getElementById("name6").innerHTML;
            var quantity6 = document.getElementById("quantity6").value;
            var price6 = document.getElementById("price6").innerHTML;
            var size6 = document.querySelector('input[name="size6"]:checked').value;
    
            localStorage.setItem("productName6",name6);
            localStorage.setItem("productQuantity6",quantity6);
            localStorage.setItem("productPrice6",price6);
            localStorage.setItem("productSize6",size6);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart7 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name7 = document.getElementById("name7").innerHTML;
            var quantity7 = document.getElementById("quantity7").value;
            var price7 = document.getElementById("price7").innerHTML;
            var size7 = document.querySelector('input[name="size7"]:checked').value;
    
            localStorage.setItem("productName7",name7);
            localStorage.setItem("productQuantity7",quantity7);
            localStorage.setItem("productPrice7",price7);
            localStorage.setItem("productSize7",size7);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }


    }

    function addCart8 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name8 = document.getElementById("name8").innerHTML;
            var quantity8 = document.getElementById("quantity8").value;
            var price8 = document.getElementById("price8").innerHTML;
            var size8 = document.querySelector('input[name="size8"]:checked').value;
    
            localStorage.setItem("productName8",name8);
            localStorage.setItem("productQuantity8",quantity8);
            localStorage.setItem("productPrice8",price8);
            localStorage.setItem("productSize8",size8);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }

    function addCart9 (){

        if (localStorage.getItem("haveLogin") == "yes")
        {
            var name9 = document.getElementById("name9").innerHTML;
            var quantity9 = document.getElementById("quantity9").value;
            var price9 = document.getElementById("price9").innerHTML;
            var size9 = document.querySelector('input[name="size9"]:checked').value;
    
            localStorage.setItem("productName9",name9);
            localStorage.setItem("productQuantity9",quantity9);
            localStorage.setItem("productPrice9",price9);
            localStorage.setItem("productSize9",size9);
    
            window.alert("Added to cart");
        }
        else
        {
            window.alert("You have to login or sign up first");
            location.href = "login.html";
        }

    }
    /*------------------------------------------------- */


    /*delete item in cart */
    function remove (num) {
        var removeID = "productQuantity" + num;
        localStorage.removeItem(removeID);

        location.reload();
    }
    /*-------------------------------------- */


    /* show items added to cart */
    function loadCart() {


        if (localStorage.getItem("productQuantity1") != null)
        {
            document.getElementById("showName1").innerHTML = 
            '<button class="deletebtn" onclick="remove(1)"><img src="delete.png"/></button>' + 
            '<img src= "shirts_picture/shirt1.jpg" class="preview"/>' + 
            localStorage.getItem("productName1");
            document.getElementById("showQuantity1").innerHTML = "Quantity: " + localStorage.getItem("productQuantity1");
            document.getElementById("showUnitPrice1").innerHTML = "Unit Price: " + localStorage.getItem("productPrice1");
            document.getElementById("showSize1").innerHTML = "Size: " + localStorage.getItem("productSize1");

            var unit_price1 = 199.90;
            var quantity1 = parseInt(localStorage.getItem("productQuantity1"));
            var subtotal1 = parseFloat(unit_price1 * quantity1).toFixed(2);
            
            document.getElementById("showSubtotal1").innerHTML = "Subtotal: RM " + subtotal1;
        }

        if (localStorage.getItem("productQuantity2") != null)
        {
            document.getElementById("showName2").innerHTML = 
            '<button class="deletebtn" onclick="remove(2)"><img src="delete.png"/></button>' + 
            '<img src= "shirts_picture/shirt2.jpg" class="preview"/>' + 
            localStorage.getItem("productName2");
            document.getElementById("showQuantity2").innerHTML = "Quantity: " + localStorage.getItem("productQuantity2");
            document.getElementById("showUnitPrice2").innerHTML = "Unit Price: " + localStorage.getItem("productPrice2");
            document.getElementById("showSize2").innerHTML = "Size: " + localStorage.getItem("productSize2");

            var unit_price2 = 149.90;
            var quantity2 = parseInt(localStorage.getItem("productQuantity2"));
            var subtotal2 = parseFloat(unit_price2 * quantity2).toFixed(2);
            
            document.getElementById("showSubtotal2").innerHTML = "Subtotal: RM " + subtotal2;
        }

        if (localStorage.getItem("productQuantity3") != null)
        {
            document.getElementById("showName3").innerHTML = '<button class="deletebtn" onclick="remove(3)"><img src="delete.png"/></button>' + 
            '<img src= "shirts_picture/shirt3.jpg" class="preview"/>' + 
            localStorage.getItem("productName3");
            document.getElementById("showQuantity3").innerHTML = "Quantity: " + localStorage.getItem("productQuantity3");
            document.getElementById("showUnitPrice3").innerHTML = "Unit Price: " + localStorage.getItem("productPrice3");
            document.getElementById("showSize3").innerHTML = "Size: " + localStorage.getItem("productSize3"); 

            var unit_price3 = 59.00;
            var quantity3 = parseInt(localStorage.getItem("productQuantity3"));
            var subtotal3 = parseFloat(unit_price3 * quantity3).toFixed(2);
            
            document.getElementById("showSubtotal3").innerHTML = "Subtotal: RM " + subtotal3;
        }

        if (localStorage.getItem("productQuantity4") != null)
        {
            document.getElementById("showName4").innerHTML = 
            '<button class="deletebtn" onclick="remove(4)"><img src="delete.png"/></button>' + 
            '<img src= "pants_picture/pants1-1.png" class="preview"/>' + 
            localStorage.getItem("productName4");
            document.getElementById("showQuantity4").innerHTML = "Quantity: " + localStorage.getItem("productQuantity4");
            document.getElementById("showUnitPrice4").innerHTML = "Unit Price: " + localStorage.getItem("productPrice4");
            document.getElementById("showSize4").innerHTML = "Size: " + localStorage.getItem("productSize4");

            var unit_price4 = 89.90;
            var quantity4 = parseInt(localStorage.getItem("productQuantity4"));
            var subtotal4 = parseFloat(unit_price4 * quantity4).toFixed(2);
            
            document.getElementById("showSubtotal4").innerHTML = "Subtotal: RM " + subtotal4;
        }

        if (localStorage.getItem("productQuantity5") != null)
        {
            document.getElementById("showName5").innerHTML = 
            '<button class="deletebtn" onclick="remove(5)"><img src="delete.png"/></button>' + 
            '<img src= "pants_picture/pants2-1.png" class="preview"/>' + 
            localStorage.getItem("productName5");
            document.getElementById("showQuantity5").innerHTML = "Quantity: " + localStorage.getItem("productQuantity5");
            document.getElementById("showUnitPrice5").innerHTML = "Unit Price: " + localStorage.getItem("productPrice5");
            document.getElementById("showSize5").innerHTML = "Size: " + localStorage.getItem("productSize5");

            var unit_price5 = 79.00;
            var quantity5 = parseInt(localStorage.getItem("productQuantity5"));
            var subtotal5 = parseFloat(unit_price5 * quantity5).toFixed(2);
            
            document.getElementById("showSubtotal5").innerHTML = "Subtotal: RM " + subtotal5;
        }

        if (localStorage.getItem("productQuantity6") != null)
        {
            document.getElementById("showName6").innerHTML = 
            '<button class="deletebtn" onclick="remove(6)"><img src="delete.png"/></button>' + 
            '<img src= "pants_picture/pants3-1.png" class="preview"/>' + 
            localStorage.getItem("productName6");
            document.getElementById("showQuantity6").innerHTML = "Quantity: " + localStorage.getItem("productQuantity6");
            document.getElementById("showUnitPrice6").innerHTML = "Unit Price: " + localStorage.getItem("productPrice6");
            document.getElementById("showSize6").innerHTML = "Size: " + localStorage.getItem("productSize6");

            var unit_price6 = 299.00;
            var quantity6 = parseInt(localStorage.getItem("productQuantity6"));
            var subtotal6 = parseFloat(unit_price6 * quantity6).toFixed(2);
            
            document.getElementById("showSubtotal6").innerHTML = "Subtotal: RM " + subtotal6;
        }

        if (localStorage.getItem("productQuantity7") != null)
        {
            document.getElementById("showName7").innerHTML = 
            '<button class="deletebtn" onclick="remove(7)"><img src="delete.png"/></button>' + 
            '<img src= "shoes_picture/shoes1-1.png" class="preview"/>' + 
            localStorage.getItem("productName7");
            document.getElementById("showQuantity7").innerHTML = "Quantity: " + localStorage.getItem("productQuantity7");
            document.getElementById("showUnitPrice7").innerHTML = "Unit Price: " + localStorage.getItem("productPrice7");
            document.getElementById("showSize7").innerHTML = "Size: " + localStorage.getItem("productSize7");

            var unit_price7 = 389.00;
            var quantity7 = parseInt(localStorage.getItem("productQuantity7"));
            var subtotal7 = parseFloat(unit_price7 * quantity7).toFixed(2);
            
            document.getElementById("showSubtotal7").innerHTML = "Subtotal: RM " + subtotal7;
        }

        if (localStorage.getItem("productQuantity8") != null)
        {
            document.getElementById("showName8").innerHTML = 
            '<button class="deletebtn" onclick="remove(8)"><img src="delete.png"/></button>' + 
            '<img src= "shoes_picture/shoes2-1.png" class="preview"/>' + 
            localStorage.getItem("productName8");
            document.getElementById("showQuantity8").innerHTML = "Quantity: " + localStorage.getItem("productQuantity8");
            document.getElementById("showUnitPrice8").innerHTML = "Unit Price: " + localStorage.getItem("productPrice8");
            document.getElementById("showSize8").innerHTML = "Size: " + localStorage.getItem("productSize8");

            var unit_price8 = 247.20;
            var quantity8 = parseInt(localStorage.getItem("productQuantity8"));
            var subtotal8 = parseFloat(unit_price8 * quantity8).toFixed(2);
            
            document.getElementById("showSubtotal8").innerHTML = "Subtotal: RM " + subtotal8;
        }
        
        if (localStorage.getItem("productQuantity9") != null)
        {
            document.getElementById("showName9").innerHTML = 
            '<button class="deletebtn" onclick="remove(9)"><img src="delete.png"/></button>' + 
            '<img src= "shoes_picture/shoes3-1.png" class="preview"/>' + 
            localStorage.getItem("productName9");
            document.getElementById("showQuantity9").innerHTML = "Quantity: " + localStorage.getItem("productQuantity9");
            document.getElementById("showUnitPrice9").innerHTML = "Unit Price: " + localStorage.getItem("productPrice9");
            document.getElementById("showSize9").innerHTML = "Size: " + localStorage.getItem("productSize9");

            var unit_price9 = 229.00;
            var quantity9 = parseInt(localStorage.getItem("productQuantity9"));
            var subtotal9 = parseFloat(unit_price9 * quantity9).toFixed(2);
            
            document.getElementById("showSubtotal9").innerHTML = "Subtotal: RM " + subtotal9;
        }
    /*------------------------------------------------- */




    /*calculate and show total */ 

        
        /*ignore calculation of the item if removed (value == null) */
        if (localStorage.getItem("productQuantity1") == null)
        {
            quantity1 = 0;
            unit_price1 = 0;
        }
        if (localStorage.getItem("productQuantity2") == null)
        {
            quantity2 = 0;
            unit_price2 = 0;
        }
        if (localStorage.getItem("productQuantity3") == null)
        {
            quantity3 = 0;
            unit_price3 = 0;
        }
        if (localStorage.getItem("productQuantity4") == null)
        {
            quantity4 = 0;
            unit_price4 = 0;
        }
        if (localStorage.getItem("productQuantity5") == null)
        {
            quantity5 = 0;
            unit_price5 = 0;
        }
        if (localStorage.getItem("productQuantity6") == null)
        {
            quantity6 = 0;
            unit_price6 = 0;
        }
        if (localStorage.getItem("productQuantity7") == null)
        {
            quantity7 = 0;
            unit_price7 = 0;
        }
        if (localStorage.getItem("productQuantity8") == null)
        {
            quantity8 = 0;
            unit_price8 = 0;
        }
        if (localStorage.getItem("productQuantity8") == null)
        {
            quantity8 = 0;
            unit_price8 = 0;
        }
        if (localStorage.getItem("productQuantity9") == null)
        {
            quantity9 = 0;
            unit_price9 = 0;
        }
        /*----------------------------------------------------------- */
        var total = Number((unit_price1 * quantity1) + (unit_price2 * quantity2) + (unit_price3 * quantity3) + (unit_price4 * quantity4) + (unit_price5 * quantity5) + (unit_price6 * quantity6) + (unit_price7 * quantity7) + (unit_price8 * quantity8) + (unit_price9 * quantity9));


        if (document.getElementById("transport").selectedIndex == 0)
        {
            total = total + 10;
        }
        else if (document.getElementById("transport").selectedIndex == 1)
        {
            total = total + 30;
        }
        else
        {
            total = total + 80;
        }

        //only show total if cart contain at least 1 item
        if (localStorage.getItem("productQuantity1") != null || localStorage.getItem("productQuantity2") != null || localStorage.getItem("productQuantity3") != null || localStorage.getItem("productQuantity4") != null || localStorage.getItem("productQuantity5") != null || localStorage.getItem("productQuantity6") != null || localStorage.getItem("productQuantity7") != null || localStorage.getItem("productQuantity8") != null || localStorage.getItem("productQuantity9") != null)
        {
            document.getElementById("total_amount").innerHTML = parseFloat(total).toFixed(2);
        }
        else
        {
            document.getElementById("total_amount").innerHTML = "0.00";
        }
        
        
    /*------------------------------------------------- */
    }










