const loadUserBtn = document.getElementById("loadUserBtn");
const userCard = document.getElementById("userCard");
const userAvatar = document.getElementById("userAvatar");
const userName = document.getElementById("userName");
const userCell = document.getElementById("userCell");
const userCity = document.getElementById("userCity");
const userCountry = document.getElementById("userCountry");
const hint = document.getElementById("hint");
const errorEl = document.getElementById("error");

loadUserBtn.addEventListener("click", () => {
  errorEl.textContent = "";
  hint.textContent = "Завантаження даних користувача...";
  userCard.classList.add("hidden");

  fetch("https://randomuser.me/api")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Помилка HTTP: " + response.status);
      }
      return response.json();
    })
    .then((data) => {
      const user = data.results[0];

      const pictureUrl = user.picture?.large || user.picture?.medium;
      const nameObj = user.name;
      const fullName = `${nameObj.title} ${nameObj.first} ${nameObj.last}`;
      const cell = user.cell;
      const city = user.location?.city;
      const country = user.location?.country;

      if (pictureUrl) {
        userAvatar.src = pictureUrl;
      } else {
        userAvatar.removeAttribute("src");
      }

      userName.textContent = fullName;
      userCell.textContent = cell;
      userCity.textContent = city;
      userCountry.textContent = country;

      hint.textContent = "Дані успішно завантажено з randomuser.me.";
      userCard.classList.remove("hidden");
    })
    .catch((error) => {
      console.error(error);
      hint.textContent = "Натисніть кнопку, щоб отримати випадкового користувача.";
      errorEl.textContent =
        "Не вдалося завантажити дані користувача. Спробуйте ще раз.";
    });
});
