// ----- 1. Dark mode button -----
var themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
};

// ----- 2. Contact form -----
var sendBtn = document.getElementById("send-btn");

sendBtn.onclick = function () {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var message = document.getElementById("message").value;
  var result = document.getElementById("result");

  if (name == "" || email == "" || message == "") {
    result.textContent = "Please fill all the fields!";
    result.style.color = "red";
  } else {
    result.textContent = "Thank you " + name + "! Message sent.";
    result.style.color = "green";
  }
};
