function validateForm() {
    let username = document.forms["grade-form"]["student"].value = username.trim();
    if (username.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}
