/* =========================
   1. MOBILMENY
========================= */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

/* =========================
   2. BOKNINGSFORMULÄR
========================= */

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const dateInput = document.querySelector("#date");
  const guestsInput = document.querySelector("#guests");

  const successMessage = document.querySelector("#success-message");
  const confirmationText = document.querySelector("#confirmation-text");

  // Förhindrar att användaren väljer ett datum i det förflutna.

  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  dateInput.min = `${year}-${month}-${day}`;

  // Visar ett felmeddelande under ett fält.

  function showError(input, message) {
    const errorElement = document.querySelector(`#${input.id}-error`);

    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = message;
  }

  // Tar bort felmeddelandet när fältet är korrekt.

  function clearError(input) {
    const errorElement = document.querySelector(`#${input.id}-error`);

    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    errorElement.textContent = "";
  }

  // Kontrollerar formuläret när användaren skickar det.

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    // Kontrollerar namn.

    if (nameInput.value.trim() === "") {
      showError(nameInput, "Fyll i ditt namn");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Kontrollerar e-post.

    if (emailInput.value.trim() === "" || !emailInput.validity.valid) {
      showError(emailInput, "Fyll i en giltig e-postadress");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // Kontrollerar datum.

    if (dateInput.value === "" || dateInput.value < dateInput.min) {
      showError(dateInput, "Välj ett giltigt datum");
      isValid = false;
    } else {
      clearError(dateInput);
    }

    // Kontrollerar antal personer.

    const guests = Number(guestsInput.value);

    if (!Number.isInteger(guests) || guests < 1 || guests > 8) {
      showError(guestsInput, "Ange 1–8 personer");
      isValid = false;
    } else {
      clearError(guestsInput);
    }

    // Avbryter om något fält inte är korrekt.

    if (!isValid) {
      const firstError = bookingForm.querySelector(".invalid");

      if (firstError) {
        firstError.focus();
      }

      return;
    }

    // Hämtar information från formuläret.

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const date = dateInput.value;
    const time = document.querySelector("#time").value;

    // Skapar en personlig bokningsbekräftelse.

    confirmationText.textContent =
      `Tack ${name}! Vi har tagit emot din bokning för ` +
      `${guests} personer den ${date} kl ${time}. ` +
      `Du får en bekräftelse på ${email}.`;

    // Döljer formuläret och visar bekräftelsen.

    bookingForm.hidden = true;
    successMessage.hidden = false;
  });

  // Tar bort felmeddelanden när användaren ändrar sina uppgifter.

  [nameInput, emailInput, dateInput, guestsInput].forEach(function (input) {
    input.addEventListener("input", function () {
      clearError(input);
    });

    input.addEventListener("change", function () {
      clearError(input);
    });
  });
}
