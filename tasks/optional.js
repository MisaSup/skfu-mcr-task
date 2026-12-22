export const factorial = (n) => {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
};

export const fibonacci = (n) => {
  if (n < 0) return -1;
  if (n === 0) return 0;
  if (n === 1) return 1;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    const temp = a + b;
    a = b;
    b = temp;
  }
  return b;
};

export const isFalsy = (val) => !val;

export const palindrome = (str) => {
  const cleaned = str.toLowerCase().replace(/[^a-zа-я0-9]/gi, "");
  return cleaned === cleaned.split("").reverse().join("");
};

export const keepRepeated = (str) => {
  const counts = {};
  for (const ch of str.toLowerCase()) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  let result = "";
  for (const ch of str) {
    if (counts[ch.toLowerCase()] > 1) {
      result += ch;
    }
  }
  return result;
};

export const uniqueChars = (str) => {
  const seen = new Set();
  let result = "";
  for (const ch of str) {
    const lower = ch.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      result += ch;
    }
  }
  return result;
};