const form = document.getElementById("bookingForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  message.textContent =
    "Заявку успішно відправлено!";
});