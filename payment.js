function caution()
{
    if((localStorage.getItem("signUpAddress1") == null && localStorage.getItem("signUpAddress2") == null && localStorage.getItem("signUpCity") == null && localStorage.getItem("signUpState") == null && localStorage.getItem("signUpPostalCode") == null && localStorage.getItem("signUpPhone") == null && localStorage.getItem("signUpGender") == null)
    || (localStorage.getItem("signUpAddress1") == "null" && localStorage.getItem("signUpAddress2") == "null" && localStorage.getItem("signUpCity") == "null" && localStorage.getItem("signUpState") == "null" && localStorage.getItem("signUpPostalCode") == "null" && localStorage.getItem("signUpPhone") == "null" && localStorage.getItem("signUpGender") == "null")){
        window.alert("You have to complete your personal information first");
        location.href = "profile.html";  
    }
    else if (document.getElementById('custName').value != "" && document.getElementById('cardNum').value != "" && document.getElementById('expDate').value != "" && document.getElementById('ccv').value != "")
    {

        /*to store login and sign up information before clearing all local storage */
        var storeLoginName = localStorage.getItem("loginName");
        var storeLoginPassword = localStorage.getItem("loginPassword");
        var storeSignUpName = localStorage.getItem("signUpName");
        var storeSignUpPassword = localStorage.getItem("signUpPassword");
        var storeSignUpEmail = localStorage.getItem("signUpEmail");
        var storeSignUpAddress1 = localStorage.getItem("signUpAddress1");
        var storeSignUpAddress2 = localStorage.getItem("signUpAddress2");
        var storeSignUpCity = localStorage.getItem("signUpCity");
        var storeSignUpState = localStorage.getItem("signUpState");
        var storeSignUpPostalCode = localStorage.getItem("signUpPostalCode");
        var storeSignUpPhone = localStorage.getItem("signUpPhone");
        var storeSignUpGender = localStorage.getItem("signUpGender");
    





        localStorage.clear();
        localStorage.setItem("loginName",storeLoginName);
        localStorage.setItem("loginPassword",storeLoginPassword);
        localStorage.setItem("signUpName",storeSignUpName);
        localStorage.setItem("signUpPassword",storeSignUpPassword);
        localStorage.setItem("signUpEmail",storeSignUpEmail);
        localStorage.setItem("signUpAddress1",storeSignUpAddress1);
        localStorage.setItem("signUpAddress2",storeSignUpAddress2);
        localStorage.setItem("signUpCity",storeSignUpCity);
        localStorage.setItem("signUpState",storeSignUpState);
        localStorage.setItem("signUpPostalCode",storeSignUpPostalCode);
        localStorage.setItem("signUpPhone",storeSignUpPhone);
        localStorage.setItem("signUpGender",storeSignUpGender);
        return true;
    }
    else
    {
        return false;
    }

    
}


