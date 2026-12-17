const STORAGE_KEY = "bookmateProfile";

function readProfile() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

const profileForm = document.getElementById("profileForm");
if (profileForm) {
  const saved = readProfile();
  Object.entries(saved).forEach(([key, value]) => {
    const field = profileForm.elements[key];
    if (!field) return;
    if (field.type === "radio") {
      const radio = profileForm.querySelector(`input[name="${key}"][value="${CSS.escape(value)}"]`);
      if (radio) radio.checked = true;
    } else if (field.type === "checkbox") {
      field.checked = Boolean(value);
    } else {
      field.value = value;
    }
  });

  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(profileForm).entries());
    data.consent = profileForm.elements.consent.checked;
    const old = readProfile();
    data.password = old.password || data.password;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    alert("Анкета сохранена!");
    window.location.href = "profile.html";
  });
}

const profileName = document.getElementById("profileName");
if (profileName) {
  const data = readProfile();
  const set = (id, value, fallback = "—") => {
    const element = document.getElementById(id);
    if (element) element.textContent = value || fallback;
  };
  set("profileName", data.name, "Новый читатель");
  set("profileNickname", data.nickname ? "@" + data.nickname : "@nickname");
  set("profileEmail", data.email);
  set("profileAge", data.age);
  set("profileBirthday", data.birthday);
  set("profileGenre", data.genre);
  set("profileBooks", data.books);
  set("profileWord", data.word);
  set("profileFrequency", data.frequency);
  set("profileAbout", data.about, "Пока ничего не рассказано.");
}

const passwordForm = document.getElementById("passwordForm");
if (passwordForm) {
  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(passwordForm);
    const current = readProfile();
    const message = document.getElementById("passwordMessage");
    if (!current.password) {
      message.textContent = "Сначала заполните анкету, чтобы задать пароль.";
      return;
    }
    if (fields.get("oldPassword") !== current.password) {
      message.textContent = "Текущий пароль введён неправильно.";
      return;
    }
    if (fields.get("newPassword") !== fields.get("repeatPassword")) {
      message.textContent = "Новые пароли не совпадают.";
      return;
    }
    current.password = fields.get("newPassword");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    passwordForm.reset();
    message.textContent = "Пароль успешно изменён!";
  });
}
