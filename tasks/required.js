export function helloWorld() {
  const message = "Hello, World!";
  console.log(message);
  return message;
}

export const getString = (text) => text;

export const getLength = (items) => items.length;
export const getFirst = (items) => items[0];
export const getLast = (items) => items[items.length - 1];
export const pushElement = (items, item) => { items.push(item); return items; };
export const popElement = (items) => items.pop();

export function getAnimalDescription({ animal, legs, color }) {
  return `The ${color} ${animal} has ${legs} legs`;
}

export const getObjKeys = (target) => Object.keys(target);
export const getObjValues = (target) => Object.values(target);

export const patchObj = (base, extra) => ({ ...base, ...extra });

export const deleteItem = (items, target) => items.filter((val) => val !== target);

export const multiplyByTwo = (nums) => nums.map((x) => x * 2);

export function getAssessments(scores) {
  return scores.reduce((acc, s) => {
    if (s === 10) acc[5]++;
    else if (s >= 8) acc[4]++;
    else if (s >= 5) acc[3]++;
    else acc[2]++;
    return acc;
  }, { 5: 0, 4: 0, 3: 0, 2: 0 });
}

export const hasBoolean = (items) => items.some((v) => typeof v === "boolean");

export const isStringArray = (items) => Array.isArray(items) && items.length > 0 && items.every((v) => typeof v === "string");

export function return2007(text) {
  return text
    .split("")
    .reduce((res, ch, idx) => {
      const c = ch === "В" ? "Ф" : ch === "в" ? "ф" : ch;
      return res + (idx % 2 === 0 ? c.toUpperCase() : c.toLowerCase());
    }, "") + ":*";
}
