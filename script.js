const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");


function checkPassword(){
  return password.value === confirmPassword.value;
}

confirmPassword.addEventListener("input",() => {
  const checker = checkPassword();

  if (checker === false){
    confirmPassword.setCustomValidity("Password do not match");
  } else {
    confirmPassword.setCustomValidity("");
  }
});
