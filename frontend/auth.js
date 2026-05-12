function login(){

  const usernameInput = document.getElementById("username").value;
  const passwordInput = document.getElementById("password").value;

  const savedUsername = localStorage.getItem("username");
  const savedPassword = localStorage.getItem("password");

  // Default account for testing or if not registered
  const defaultUser = "user";
  const defaultPass = "123";

  if(
    (usernameInput === savedUsername && passwordInput === savedPassword && savedUsername !== null) ||
    (usernameInput === defaultUser && passwordInput === defaultPass)
  ){

    localStorage.setItem("isLogin", "true");
    
    // Redirect with a slight delay for better experience
    setTimeout(() => {
      window.location.href = "index.html";
    }, 100);

  }else{

    if(!savedUsername && usernameInput !== defaultUser){
        alert("Akun belum terdaftar. Silakan register terlebih dahulu atau gunakan user/123.");
    } else {
        alert("Username atau password salah!");
    }

  }

}

function logout(){

  localStorage.removeItem("isLogin");

  window.location.href = "login.html";

}