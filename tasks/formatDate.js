export const formatDate = (date, formatString) => {
    const d = date instanceof Date ? date : new Date(date);

    const tokens = {
        YYYY: String(d.getFullYear()),
        MM: String(d.getMonth() + 1).padStart(2, '0'),
        DD: String(d.getDate()).padStart(2, '0'),
        HH: String(d.getHours()).padStart(2, '0'),
        mm: String(d.getMinutes()).padStart(2, '0')
    };

    return formatString.replace(/YYYY|MM|DD|HH|mm/g, (match) => tokens[match]);
};
