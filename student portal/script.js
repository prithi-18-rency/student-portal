function login(event) {

    event.preventDefault();

    let studentId = document.getElementById("studentId").value;
    let password = document.getElementById("password").value;

    if (studentId === "PRITHI RENCY" && password === "QWER") {

        window.location.href = "dashboard.html";

    } else {

        document.getElementById("error").innerText =
            "Invalid Student ID or Password";

    }
}


function logout() {

    window.location.href = "index.html";

}