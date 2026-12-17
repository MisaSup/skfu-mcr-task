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

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const getCountdown = (futureDate) => {
    const target = futureDate instanceof Date ? futureDate : new Date(futureDate);
    const diffMs = target.getTime() - Date.now();

    if (diffMs <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diffMs / DAY);
    const hours = Math.floor((diffMs % DAY) / HOUR);
    const minutes = Math.floor((diffMs % HOUR) / MINUTE);
    const seconds = Math.floor((diffMs % MINUTE) / SECOND);

    return { days, hours, minutes, seconds };
};