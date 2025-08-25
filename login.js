var accountBag = []
var passwordBag = []

function signup(){
    var email = document.getElementById("email").value;
    var name = document.getElementById("name").value;
    var password = document.getElementById("password").value;

    localStorage.setItem("signUpEmail",email);
    localStorage.setItem("signUpName",name);
    localStorage.setItem("signUpPassword",password);

    // for logout.js to show logout word on top nav because in logout(), signUpName and signUpPassword wont be cleared.
    localStorage.setItem("newAccount",password);

    //to store name in profile and can be cleared if logout
    localStorage.setItem("profileName",name);

    window.alert("Signup Successful");
    location.href = "login.html";
}



    // store registered account data in account data base
    if (localStorage.getItem("signUpName") != null && localStorage.getItem("signUpPassword") != null)
    {
        var newName = localStorage.getItem("signUpName");
        var newPassword = localStorage.getItem("signUpPassword");

        accountBag.push(newName);
        passwordBag.push(newPassword);
        localStorage.setItem("haveLogin", "yes");                                                           //
    }

    // TEST TO SEE WHETHER THE DATA ARE STORED
    for (var i = 0; i < accountBag.length; i++)
    {
        console.log(accountBag[i]);
    }

    

function login () {
    var accountInput = document.getElementById("username");
    var passwordInput = document.getElementById("password");

    /*1 = false, 0 = true */
    var accountOk = 1;
    var passwordOk = 1;
    var number = -999;


    /*validate whether account and password correct */
    for(var num = 0; num < accountBag.length; num++){
        if(accountInput.value.toLowerCase() === accountBag[num]){
            accountOk = 0;
            number = num;
        }
    }

    if(passwordInput.value == passwordBag[number]){
        passwordOk = 0;
    }



    if(accountOk == 1){
        alert("Invalid user name");
        username.select();
        return false;
    }

    if(passwordOk == 1){
        alert("Wrong password!!");
        password.select();
        return false;
    }



    if(accountOk == 0 && passwordOk == 0){
        localStorage.setItem("loginName",accountInput.value);
        localStorage.setItem("loginPassword",passwordInput.value);
        localStorage.setItem("haveLogin", "yes");
        
        //get information form logout.js
        var email3 = localStorage.getItem("signUpEmail2");
        var name3 = localStorage.getItem("signUpName22");
        var address13 = localStorage.getItem("signUpAddress12");
        var address23 = localStorage.getItem("signUpAddress22");
        var city3 = localStorage.getItem("signUpCity2");
        var state3 = localStorage.getItem("signUpState2");
        var postalCode3 = localStorage.getItem("signUpPostalCode2");
        var phone3 = localStorage.getItem("signUpPhone2");
        var gender3 = localStorage.getItem("signUpGender2");

    localStorage.setItem("signUpEmail",email3);
    localStorage.setItem("signUpName2",name3);
    localStorage.setItem("signUpAddress1",address13);
    localStorage.setItem("signUpAddress2",address23);
    localStorage.setItem("signUpCity",city3);
    localStorage.setItem("signUpState",state3);
    localStorage.setItem("signUpPostalCode",postalCode3);
    localStorage.setItem("signUpPhone",phone3);
    localStorage.setItem("signUpGender",gender3);
    }
}

