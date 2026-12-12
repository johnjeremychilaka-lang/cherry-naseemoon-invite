
// OPEN INVITATION
const openButton = document.getElementById("openButton");
const openingScreen = document.getElementById("openingScreen");
const invitation = document.getElementById("invitation");

openButton.addEventListener("click", function () {
  openingScreen.classList.add("hidden");
  invitation.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// WEDDING DATE
const weddingDate = new Date("2027-01-14T18:30:00+05:30").getTime();

// COUNTDOWN
function updateCountdown() {
  const now = new Date().getTime();
  const difference = weddingDate - now;

  if (difference <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );
  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );
  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

// UPDATE EVERY SECOND
updateCountdown();
setInterval(updateCountdown, 1000);

console.log("Wedding Invitation Website Loaded Successfully!");
