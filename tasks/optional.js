/*
    task-optional-00 factorial
*/
export const factorial = (n) => {
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
};

/*
    task-optional-01 fibonacci
*/
export const fibonacci = (n) => {
    if (n < 0) return -1;
    if (n === 0) return 0;
    if (n === 1) return 1;

    let a = 0;
    let b = 1;
    for (let i = 2; i <= n; i++) {
        const next = a + b;
        a = b;
        b = next;
    }
    return b;
};

/*
    task-optional-02 isFalsy
*/
export const isFalsy = (value) => {
    return !value;
};

/*
    task-optional-03 palindrome
*/
export const palindrome = (str) => {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
};

/*
    task-optional-04 keepRepeated
*/
export const keepRepeated = (str) => {
    const counts = {};
    const lower = str.toLowerCase();

    for (const ch of lower) {
        counts[ch] = (counts[ch] || 0) + 1;
    }

    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (counts[lower[i]] > 1) {
            result += str[i];
        }
    }
    return result;
};

/*
    task-optional-05 uniqueChars
*/
export const uniqueChars = (str) => {
    const seen = new Set();
    let result = '';

    for (const ch of str) {
        const key = ch.toLowerCase();
        if (!seen.has(key)) {
            seen.add(key);
            result += ch;
        }
    }
    return result;
};