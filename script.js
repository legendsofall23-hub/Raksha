// Birthday Age Counter
function updateCountdown() {
    const birthday = new Date(2008, 11, 21, 0, 0, 0);
    const now = new Date();

    let years = now.getFullYear() - birthday.getFullYear();

    let lastBirthday = new Date(
        birthday.getFullYear() + years,
        birthday.getMonth(),
        birthday.getDate()
    );

    if (now < lastBirthday) {
        years--;
        lastBirthday = new Date(
            birthday.getFullYear() + years,
            birthday.getMonth(),
            birthday.getDate()
        );
    }

    const elapsed = now - lastBirthday;

    const days = Math.floor(elapsed / (1000 * 60 * 60 * 24));
    const hours = Math.floor((elapsed / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((elapsed / (1000 * 60)) % 60);
    const seconds = Math.floor((elapsed / 1000) % 60);

    document.getElementById("years").textContent =
        String(years).padStart(2, "0");

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
