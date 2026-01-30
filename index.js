let homeScore = 0;
let guestScore = 0;

function addHome(points) {
    homeScore += points;
    document.getElementById("home-score").textContent = homeScore;
}

function addGuest(points) {
    guestScore += points;
    document.getElementById("guest-score").textContent = guestScore;
}

document.getElementById("home-add-1").addEventListener("click", function() {
    addHome(1);
});

document.getElementById("home-add-2").addEventListener("click", function() {
    addHome(2);
});

document.getElementById("home-add-3").addEventListener("click", function() {
    addHome(3);
});

document.getElementById("guest-add-1").addEventListener("click", function() {
    addGuest(1);
});

document.getElementById("guest-add-2").addEventListener("click", function() {
    addGuest(2);
});

document.getElementById("guest-add-3").addEventListener("click", function() {
    addGuest(3);
});
