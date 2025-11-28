
let users = JSON.parse(localStorage.getItem("users")) || [];


const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("regUser").value.trim();
        const password = document.getElementById("regPass").value.trim();
        const msg = document.getElementById("regMsg");

        
        if (users.some(u => u.username === username)) {
            msg.textContent = "Username already exists!";
            msg.style.color = "red";
            return;
        }

        
        users.push({ username, password });
        localStorage.setItem("users", JSON.stringify(users));

        
        localStorage.setItem("loggedInUser", username);

        
        window.location.href = "login.html";
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document.getElementById("loginUser").value.trim();
        const password = document.getElementById("loginPass").value.trim();
        const msg = document.getElementById("loginMsg");

        const validUser = users.find(
            u => u.username === username && u.password === password
        );

        if (!validUser) {
            msg.textContent = "Invalid credentials.";
            msg.style.color = "red";
            return;
        }

        
        localStorage.setItem("loggedInUser", username);

       
        window.location.href = "index.html";
    });
}


function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}