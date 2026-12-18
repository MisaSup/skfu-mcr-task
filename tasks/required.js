// task-00
export const helloWorld = () => {
  const message = "Hello, World!";
  console.log(message);
  return message;
};

// task-01
export const getString = (str) => {
  return str;
};

// task-02
export const getLength = (arr) => arr.length;

export const getFirst = (arr) => arr[0];

export const getLast = (arr) => arr[arr.length - 1];

export const pushElement = (arr, elem) => {
  arr.push(elem);
  return arr;
};

export const popElement = (arr) => {
  return arr.pop();
};

// task-03
export const getAnimalDescription = (obj) => {
  const { animal, legs, color } = obj;
  return `The ${color} ${animal} has ${legs} legs`;
};

// task-04
export const getObjKeys = (obj) => Object.keys(obj);

export const getObjValues = (obj) => Object.values(obj);

// task-05
export const patchObj = (obj, updates) => {
  return { ...obj, ...updates };
};

// task-06
export const deleteItem = (arr, item) => {
  return arr.filter((el) => el !== item);
};

// task-07
export const multiplyByTwo = (arr) => arr.map((n) => n * 2);

// task-08
export const getAssessments = (arr) => {
  return arr.reduce((acc, n) => {
    let grade;
    if (n === 10) grade = 5;
    else if (n >= 8) grade = 4;
    else if (n >= 5) grade = 3;
    else grade = 2;
    acc[grade] = (acc[grade] || 0) + 1;
    return acc;
  }, {});
};

// task-09
export const hasBoolean = (arr) => {
  return arr.some((el) => typeof el === 'boolean');
};

export const isStringArray = (arr) => {
  return arr.length > 0 && arr.every((el) => typeof el === 'string');
};

// task-10
export const return2007 = (str) => {
  const withF = str.replace(/[Вв]/g, 'Ф');
  const chars = withF.split('');
  const result = chars.reduce((acc, char, index) => {
    // Каждый чётный символ — заглавная (используем 1-based: чётные позиции 2, 4, 6...)
    if ((index + 1) % 2 === 0) {
      acc.push(char.toUpperCase());
    } else {
      acc.push(char);
    }
    return acc;
  }, []).join('');
  return result + ':*';
};