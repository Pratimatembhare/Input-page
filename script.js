// Page load hote hi saved name show karega
window.onload = function() {
    let savedName = localStorage.getItem("username");
    if (savedName) {
        document.getElementById("output").innerText = "Welcome " + savedName;
    }
};

// Button click par naam save karega
function saveName() {
    let inputName = document.getElementById("inputName").value;
    localStorage.setItem("username", inputName);
    document.getElementById("output").innerText = "Welcome" + inputName;
}
