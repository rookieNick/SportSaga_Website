
function submission () {
    var message = document.getElementById("message").value;
    var mail = document.getElementById("mail").value;
    var firstName = document.getElementById("firstName").value;
    var lastName = document.getElementById("lastName").value;
    var phone = document.getElementById("phone").value;
    
    if (message == "" || mail == "" || firstName == "" || lastName == "" || phone == "")
    {
        alert("Please complete the form.");
        return false;
    }
    else
    {
        alert("Form submitted.");
        return true;
    }

}

