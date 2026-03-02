function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if(email === "admin@farmtrace.com" && password === "admin123") {
    message.style.color = "lightgreen";
    message.innerText = "Login Successful!";
  } else {
    message.style.color = "red";
    message.innerText = "Invalid Credentials!";
  }
}
if (email === "admin@farmtrace.com" && password === "admin123") {

    message.innerHTML = "<h3>Admin Login Successful ✅</h3>";
    popup.style.display = "flex";

    setTimeout(() => {
        window.location.href = "https://v0-organic-food-traceability-system.vercel.app/admin";
    }, 1500);
}
