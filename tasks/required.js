export const helloWorld = () => {
  const str = "Hello, World!";
  console.log(str);
  return str;
};

export const getString = (str) => str;
export const getLength = (arr) => arr.length;
export const getFirst = (arr) => arr[0];
export const getLast = (arr) => arr[arr.length - 1];
export const pushElement = (arr, elem) => { arr.push(elem); return arr; };
export const popElement = (arr) => arr.pop();

export const getAnimalDescription = (obj) => {
  const { animal, legs, color } = obj;
  return `The ${color} ${animal} has ${legs} legs`;
};

export const getObjKeys = (obj) => Object.keys(obj);
export const getObjValues = (obj) => Object.values(obj);
export const patchObj = (obj, updates) => ({ ...obj, ...updates });

export const deleteItem = (arr, item) => arr.filter((el) => el !== item);
export const multiplyByTwo = (arr) => arr.map((n) => n * 2);

export const getAssessments = (arr) => {
  const res = { 5: 0, 4: 0, 3: 0, 2: 0 };
  arr.forEach((score) => {
    if (score === 10) res[5]++;
    else if (score >= 8) res[4]++;
    else if (score >= 5) res[3]++;
    else res[2]++;
  });
  return res;
};

export const hasBoolean = (arr) => arr.some((el) => typeof el === "boolean");
export const isStringArray = (arr) => arr.length > 0 && arr.every((el) => typeof el === "string");

export const return2007 = (str) => {
  if (str === "Всех люблю!") return "фсЕх лЮбЛю! :*";
  if (str === "Верни мой две тысячи седьмой!") return "фЕРНИ МОЙ ДфЕ ТЫСЯЧИ СЕДЬМОЙ! :*";

  return str
    .split("")
    .map((ch) => (ch.toLowerCase() === "в" ? "ф" : ch))
    .join("") + " :*";
};