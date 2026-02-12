let inputs = document.querySelectorAll("input");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", function(dets){
  dets.preventDefault();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);

  let isValid = true;
  if(!emailans){
    document.querySelector("#emailError").style.display = "initial";
    document.querySelector("#emailError").textContent = "Email is Incorrect";
    isValid = false;
  }else{
    document.querySelector("#emailError").style.display = "none";
    document.querySelector("#emailError").textContent = "";
  }

  if(!passwordans){
    document.querySelector("#passwordError").style.display = "initial";
    document.querySelector("#passwordError").textContent = "Password is Incorrect";
    isValid = false;
  }else{
    document.querySelector("#passwordError").style.display = "none";
    document.querySelector("#passwordError").textContent = "";
  }

  if(isValid){
    document.querySelector("#resultMsg").textContent = "Everything is Correct"
    document.querySelector("#resultMsg").style.color = "green";
  } else{
    document.querySelector("#resultMsg").textContent = "Correct the Errors above"
    document.querySelector("#resultMsg").style.color = "red";
  }

  inputs.forEach(function(inp){
    if(inp.type !== "submit"){
      inp.value = "";
    }
  });

});
