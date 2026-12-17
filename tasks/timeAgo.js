/*
    task-timeAgo
    Напишите функцию formatTimeAgo(date), которая принимает Date (или timestamp)
    и возвращает "человеческое" описание времени относительно текущего момента.

    Правила:
    - меньше 1 минуты      -> "just now"
    - меньше 1 часа        -> "N minutes ago"  (например "5 minutes ago", "1 minute ago")
    - меньше 24 часов      -> "N hours ago"    (например "3 hours ago", "1 hour ago")
    - меньше 2 суток       -> "yesterday"
    - меньше 7 суток       -> "N days ago"     (например "3 days ago")
    - 7 суток и больше     -> "DD.MM.YYYY"     (например "12.10.2023")

    Подсказки:
    - разницу удобно считать в миллисекундах: Date.now() - date.getTime()
    - переведите миллисекунды в минуты/часы/дни и возьмите Math.floor
    - не забудьте про склонение: "1 minute ago", но "2 minutes ago"
    - для формата DD.MM.YYYY пригодятся getDate(), getMonth(), getFullYear()
*/

const pad2 = (n) => String(n).padStart(2, '0');

export const formatTimeAgo = (date) => {
    const target = date instanceof Date ? date : new Date(date);
    const diffMs = Date.now() - target.getTime();

    if (diffMs < 60 * 1000) {
        return 'just now';
    }

    if (diffMs < 60 * 60 * 1000) {
        const minutes = Math.floor(diffMs / (60 * 1000));
        return minutes === 1 ? '1 minute ago' : `${minutes} minutes ago`;
    }

    if (diffMs < 24 * 60 * 60 * 1000) {
        const hours = Math.floor(diffMs / (60 * 60 * 1000));
        return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
    }

    if (diffMs < 48 * 60 * 60 * 1000) {
        return 'yesterday';
    }

    if (diffMs < 7 * 24 * 60 * 60 * 1000) {
        const days = Math.floor(diffMs / (24 * 60 * 60 * 1000));
        return `${days} days ago`;
    }

    return `${pad2(target.getDate())}.${pad2(target.getMonth() + 1)}.${target.getFullYear()}`;
};