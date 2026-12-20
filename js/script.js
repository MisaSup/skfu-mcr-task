// ===== Тост-уведомление =====
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('toast--visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('toast--visible');
  }, 3000);
}

// ===== Подсветка выбранных radio / checkbox =====
function initOptionHighlight() {
  document.querySelectorAll('.form__option input').forEach((input) => {
    const wrapper = input.closest('.form__option');
    const sync = () => {
      if (input.type === 'radio') {
        document
          .querySelectorAll(`input[name="${input.name}"]`)
          .forEach((r) => r.closest('.form__option')?.classList.remove('form__option--checked'));
      }
      if (input.checked) wrapper.classList.add('form__option--checked');
      else wrapper.classList.remove('form__option--checked');
    };
    input.addEventListener('change', sync);
    sync();
  });
}

// ===== Валидация формы анкеты =====
function initFormValidation() {
  const form = document.querySelector('#anketa-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const password = form.querySelector('#password');
    const passwordRepeat = form.querySelector('#password-repeat');
    if (passwordRepeat && password.value !== passwordRepeat.value) {
      showToast('Пароли не совпадают');
      passwordRepeat.focus();
      return;
    }

    const agree = form.querySelector('#agree');
    if (agree && !agree.checked) {
      showToast('Нужно согласие на обработку данных');
      agree.focus();
      return;
    }

    showToast('Анкета отправлена! Спасибо 🎉');
    form.reset();
    document.querySelectorAll('.form__option--checked').forEach((el) =>
      el.classList.remove('form__option--checked')
    );
  });

  form.addEventListener('reset', () => {
    document.querySelectorAll('.form__option--checked').forEach((el) =>
      el.classList.remove('form__option--checked')
    );
  });
}

// ===== Смена пароля в профиле =====
function initPasswordChange() {
  const form = document.querySelector('#password-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const oldPass = form.querySelector('#old-password').value;
    const newPass = form.querySelector('#new-password').value;
    const repeat = form.querySelector('#new-password-repeat').value;

    if (!oldPass) { showToast('Введите текущий пароль'); return; }
    if (newPass.length < 6) { showToast('Новый пароль слишком короткий (мин. 6)'); return; }
    if (newPass !== repeat) { showToast('Новые пароли не совпадают'); return; }

    showToast('Пароль успешно изменён ✓');
    form.reset();
  });
}

// ===== Инициализация =====
document.addEventListener('DOMContentLoaded', () => {
  initOptionHighlight();
  initFormValidation();
  initPasswordChange();
});