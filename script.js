var settingsmenu = document.querySelector(".setting-menu");

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}

var settingsmenu = document.querySelector(".setting-menu");
var userIcon = document.querySelector(".nav-user-icon");

userIcon.addEventListener("click", function (e) {
    e.stopPropagation(); 
    settingsmenu.classList.toggle("settings-menu-height");
});

document.addEventListener("click", function () {
    settingsmenu.classList.remove("settings-menu-height");
});

settingsmenu.addEventListener("click", function (e) {
    e.stopPropagation();
});

