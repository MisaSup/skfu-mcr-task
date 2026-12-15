const form = document.querySelector('form');
const profile = document.querySelector('.avatar');
const passwords = [...form.querySelectorAll('input[type=password]')];
const message = form.querySelector('output');

if (profile) {
  const data = JSON.parse(sessionStorage.getItem('orbit')) || {
    username: 'Аня', age: 20, email: 'anna@example.org', date: '2026-12-19',
    topic: 'Астрофото', level: 'beginner', agree: 'on', about: 'Люблю снимать Луну.'
  };
  for (const key of ['username', 'age', 'email', 'date', 'topic', 'level']) {
    form.elements[key].value = data[key];
  }
  form.elements.about.value = data.about;
  form.elements.agree.checked = Boolean(data.agree);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (profile && passwords.some(input => input.value)) {
    const [old, next, repeat] = passwords;
    if (!old.value || !next.value || next.value !== repeat.value) {
      message.textContent = 'Заполни все поля пароля и проверь повтор.';
      return;
    }
  }
  sessionStorage.setItem('orbit', JSON.stringify(Object.fromEntries(new FormData(form))));
  if (!profile) location.href = 'profile.html';
  passwords.forEach(input => input.value = '');
  message.textContent = 'Анкета сохранена в этой вкладке.';
});

form.addEventListener('reset', () => message.textContent = '');
