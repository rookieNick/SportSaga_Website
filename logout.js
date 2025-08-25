function showLogout() {
    var loginPassword, signUpPassword;

    loginPassword = localStorage.getItem("loginPassword");
    signUpPassword = localStorage.getItem("newAccount");
//  signUpPassword = localStorage.getItem("signUpPassword");  <-- cannot because localStorage signUpPassword wont be cleared for storing new account data in local storage purpose
    if (loginPassword != null || signUpPassword != null)
    {
        document.querySelector("a[href='login.html']").innerHTML = '<p onclick="logout()"><b>Logout <img src="signout_icon.png" width ="15px" height ="15px"/><b><p>';
    }
    else
    {
        document.querySelector("a[href='login.html']").innerHTML = "Login";
    }
    
}

function logout() {
    var tempName = localStorage.getItem("signUpName");
    var tempPassword = localStorage.getItem("signUpPassword");
    
    var email2 = localStorage.getItem("signUpEmail");
    var name2 = localStorage.getItem("signUpName2");
    var address12 = localStorage.getItem("signUpAddress1");
    var address22 = localStorage.getItem("signUpAddress2");
    var city2 = localStorage.getItem("signUpCity");
    var state2 = localStorage.getItem("signUpState");
    var postalCode2 = localStorage.getItem("signUpPostalCode");
    var phone2 = localStorage.getItem("signUpPhone");
    var gender2 = localStorage.getItem("signUpGender");

    localStorage.clear();

    /*to prevent recently stored registered account data from being cleared */
    localStorage.setItem("signUpName",tempName);
    localStorage.setItem("signUpPassword",tempPassword);
    localStorage.setItem("haveLogin", "no");

    localStorage.setItem("signUpEmail2",email2);
    localStorage.setItem("signUpName22",name2);
    localStorage.setItem("signUpAddress12",address12);
    localStorage.setItem("signUpAddress22",address22);
    localStorage.setItem("signUpCity2",city2);
    localStorage.setItem("signUpState2",state2);
    localStorage.setItem("signUpPostalCode2",postalCode2);
    localStorage.setItem("signUpPhone2",phone2);
    localStorage.setItem("signUpGender2",gender2);
}