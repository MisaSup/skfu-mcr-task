/*
    task-countdown
    Напишите функцию getCountdown(futureDate), которая принимает дату в будущем
    и возвращает объект с оставшимся временем:

    {
        days: 2,
        hours: 5,
        minutes: 14,
        seconds: 33
    }

    Если дата уже прошла — вернуть объект с нулями:
    { days: 0, hours: 0, minutes: 0, seconds: 0 }

    Подсказки:
    - разница в миллисекундах: futureDate - Date.now()
    - в сутках 24 часа, в часе 60 минут, в минуте 60 секунд
    - для "извлечения" остатка используйте оператор % (остаток от деления)
    - значения должны быть целыми (Math.floor)
*/

export const getCountdown = (futureDate) => {
  let remaining = Math.max(
    0,
    Math.floor((Number(futureDate) - Date.now()) / 1000),
  );
  const days = Math.floor(remaining / 86400);
  remaining %= 86400;
  const hours = Math.floor(remaining / 3600);
  remaining %= 3600;
  return {
    days,
    hours,
    minutes: Math.floor(remaining / 60),
    seconds: remaining % 60,
  };
};
