export const formatTimeAgo = (date) => {
    const d = date instanceof Date ? date : new Date(date);
    const diffMs = Date.now() - d.getTime();

    const seconds = Math.floor(diffMs / 1000);
    if (seconds < 60) {
        return 'just now';
    }

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return minutes === 1 ? '1 minute ago' : `${minutes} minutes ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
    }

    const days = Math.floor(hours / 24);
    if (days < 2) {
        return 'yesterday';
    }

    if (days < 7) {
        return `${days} days ago`;
    }

    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();

    return `${day}.${month}.${year}`;
};
