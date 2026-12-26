function openInvitation() {

  document.getElementById("introScreen").style.display = "none";

  document.getElementById("mainInvitation").style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  startCountdown();
}


// WEDDING COUNTDOWN

function startCountdown() {

  const weddingDate = new Date(2027, 1, 11, 11, 28, 0).getTime();

  function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
      document.getElementById("countdown").innerHTML =
        "💐 आज शुभविवाहाचा मंगल दिवस! 💐";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) /
      (1000 * 60 * 60)
    );

    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) /
      (1000 * 60)
    );

    const seconds = Math.floor(
      (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
  }

  updateCountdown();

  const timer = setInterval(updateCountdown, 1000);
}
