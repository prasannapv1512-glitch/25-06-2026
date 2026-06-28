let username = "admin";
let password = "1234";

let enterUsername = prompt("Enter Username:");
let enteredPassword = prompt("Enter Password:");

if (enterUsername === username && enteredPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}