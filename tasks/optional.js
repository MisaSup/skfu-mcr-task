// task-optional-00
export const factorial = (n) => {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
};

// task-optional-01
export const fibonacci = (index) => {
  if (index < 0) return -1;
  if (index === 0) return 0;
  if (index === 1) return 1;
  return fibonacci(index - 1) + fibonacci(index - 2);
};

// task-optional-02
export const isFalsy = (value) => {
  return Boolean(value);
};

// task-optional-03
export const palindrome = (str) => {
  const normalized = str.toLowerCase().replace(/[^a-zà-ÿ0-9]/g, '');
  return normalized === normalized.split('').reverse().join('');
};

// task-optional-04
export const keepRepeated = (str) => {
  const lower = str.toLowerCase();
  const counts = new Map();
  for (const ch of lower) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  return str.split('').filter((ch) => counts.get(ch.toLowerCase()) > 1).join('');
};

// task-optional-05
export const uniqueChars = (str) => {
  const seen = new Set();
  const result = [];
  for (const ch of str) {
    const key = ch.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(ch);
    }
  }
  return result.join('');
};