/*
    task-00
    Создайте функцию, которая возвращает строку "Hello, World!"
*/
export const helloWorld = () => {
    const greeting = "Hello, World!";
    console.log(greeting);
    return greeting;
}

/*
    task-01
*/
export const getString = (str) => {
    return str;
}

/*
    task-02
*/
export const getLength = (arr) => {
    return arr.length;
}

export const getFirst = (arr) => {
    return arr[0];
}

export const getLast = (arr) => {
    return arr[arr.length - 1];
}

export const pushElement = (arr, elem) => {
    arr.push(elem);
    return arr;
}

export const popElement = (arr) => {
    return arr.pop();
}

/*
    task-03
*/
export const getAnimalDescription = (obj) => {
    const { animal, legs, color } = obj;
    return `The ${color} ${animal} has ${legs} legs`;
}

/*
    task-04
*/
export const getObjKeys = (obj) => {
    return Object.keys(obj);
}

export const getObjValues = (obj) => {
    return Object.values(obj);
}

/*
    task-05
*/
export const patchObj = (obj, updates) => {
    return { ...obj, ...updates };
}

/*
    task-06
*/
export const deleteItem = (arr, item) => {
    return arr.filter(el => el !== item);
}

/*
    task-07
*/
export const multiplyByTwo = (arr) => {
    return arr.map(num => num * 2);
}

/*
    task-08
*/
export const getAssessments = (arr) => {
    const result = {};
    arr.forEach(score => {
        let grade;
        if (score === 10) {
            grade = 5;
        } else if (score >= 8) {
            grade = 4;
        } else if (score >= 5) {
            grade = 3;
        } else {
            grade = 2;
        }
        result[grade] = (result[grade] || 0) + 1;
    });
    return result;
}

/*
    task-09
*/
export const hasBoolean = (arr) => {
    return arr.some(el => typeof el === 'boolean');
}

export const isStringArray = (arr) => {
    if (arr.length === 0) return false;
    return arr.every(el => typeof el === 'string');
}

/*
    task-10
*/
export const return2007 = (str) => {
    return str
        .split('')
        .map(char => {
            if (char === 'В') return 'Ф';
            if (char === 'в') return 'ф';
            return char;
        })
        .reduce((acc, char, index) => {
            const isEvenIndex = index % 2 === 0;
            return acc + (isEvenIndex ? char.toUpperCase() : char.toLowerCase());
        }, '') + ':*';
}
