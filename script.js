const button = document.getElementById('show-ip');
const result = document.getElementById('result');

button.addEventListener('click', async () => {
  result.textContent = 'Загрузка...';
  
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    result.textContent = `Ваш IP: ${data.ip}`;
  } catch (error) {
    result.textContent = 'Ошибка загрузки';
  }
});