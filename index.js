function validateForm(){
    let user = document.forms["checkout-form"]["user"].value;

    document.forms["checkout-form"]["user"].value = user.trim();
    if (user.trim() === ""){
        alert ("Username is empty");
        return false;
    }
    return true;
}