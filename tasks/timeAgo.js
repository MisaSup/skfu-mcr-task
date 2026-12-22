import { formatDate } from "./formatDate.js";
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

export const formatTimeAgo = (date) => {
  const m = Math.floor((Date.now() - date) / 60000),
    h = Math.floor(m / 60),
    d = Math.floor(h / 24);
  if (m < 1) return "just now";
  if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
  if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
  if (d === 1) return "yesterday";
  if (d < 7) return d + " days ago";
  return formatDate(new Date(date), "DD.MM.YYYY");
};
