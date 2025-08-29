function idleTimer() {
    var t;
    //window.onmousemove = resetTimer; // catches mouse movements
    //window.onmousedown = resetTimer; // catches mouse movements
    window.onclick = resetTimer; // catches mouse clicks
    window.onscroll = resetTimer; // catches scrolling
    window.onkeypress = resetTimer; //catches keyboard actions

    function logout() {
        if (location.pathname.split("/").pop() !== "login.html") {
            window.location.href = "login.html";
        }
        sessionStorage.clear();
    }

    function resetTimer() {
        clearTimeout(t);
        t = setTimeout(logout, 28800 * 1000); // time is in milliseconds (1000 is 1 second)
    }
}
idleTimer();
