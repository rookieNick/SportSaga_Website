function saveChanges () {
    var email,name,address1,address2,city,state,postalCode,phone,gender;
    email = document.getElementById("email").value;
    name = document.getElementById("name").value;
    address1 = document.getElementById("address1").value;
    address2 = document.getElementById("address2").value;
    city = document.getElementById("city").value;
    state = document.getElementById("state").value;
    postalCode = document.getElementById("postalcode").value;
    phone = document.getElementById("phone").value;
    gender = document.getElementById("gender").value;


    localStorage.setItem("signUpEmail",email);
    localStorage.setItem("signUpName2",name);
    localStorage.setItem("signUpAddress1",address1);
    localStorage.setItem("signUpAddress2",address2);
    localStorage.setItem("signUpCity",city);
    localStorage.setItem("signUpState",state);
    localStorage.setItem("signUpPostalCode",postalCode);
    localStorage.setItem("signUpPhone",phone);
    localStorage.setItem("signUpGender",gender);

}

function loadProfile () {

    if (localStorage.getItem("signUpName2") != "null")
    {
        document.getElementById("name").value = localStorage.getItem("signUpName2");
    }
    if (localStorage.getItem("signUpEmail") != "null")
    {
        document.getElementById("email").value = localStorage.getItem("signUpEmail"); 
    }
    if (localStorage.getItem("signUpAddress1") != "null")
    {
        document.getElementById("address1").value = localStorage.getItem("signUpAddress1"); 
    }
    if (localStorage.getItem("signUpAddress2") != "null")
    {
        document.getElementById("address2").value = localStorage.getItem("signUpAddress2"); 
    }
    if (localStorage.getItem("signUpCity") != "null")
    {
        document.getElementById("city").value = localStorage.getItem("signUpCity");
    }
    if (localStorage.getItem("signUpState") != "null")
    {
        document.getElementById("state").value = localStorage.getItem("signUpState");
    }
    if (localStorage.getItem("signUpPostalCode") != "null")
    {
        document.getElementById("postalcode").value = localStorage.getItem("signUpPostalCode");
    }
    if (localStorage.getItem("signUpPhone") != "null")
    {
        document.getElementById("phone").value = localStorage.getItem("signUpPhone");
    }
    if (localStorage.getItem("signUpGender") != "null")
    {
        document.getElementById("gender").value = localStorage.getItem("signUpGender");
    }


}


