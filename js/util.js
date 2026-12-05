const MAX_LENGTH_STRING = 140;

const getRandomInteger = (a, b = 1) => {
  if (a === undefined) {
    throw new Error ('Задайте параметр!');
  }

  const lower = Math.ceil(Math.min(Math.abs(a), Math.abs(b)));
  const upper = Math.floor(Math.max(Math.abs(a), Math.abs(b)));
  const result = Math.floor(Math.random() * (upper - lower + 1) + lower);

  return result;
};

const checkLengthString = (string, length = MAX_LENGTH_STRING) => string.length <= length;

const getRandomArrayElement = (elements) =>  elements[getRandomInteger(0, elements.length - 1)];

const createIdNumber = () => {
  let idNumber = 0;

  return function () {
    idNumber++;
    return idNumber;
  };
};

const isEscapeKey = (evt) => evt.key === 'Escape';

const createElement = (elementTag, elementClass) => {
  const element = document.createElement(elementTag);
  element.classList.add(elementClass);

  return element;
};

export {
  getRandomInteger,
  getRandomArrayElement,
  checkLengthString,
  createIdNumber,
  isEscapeKey,
  createElement
};

/**
Функция-генератор для получения уникальных идентификаторов из указанного диапазона, и так, чтобы они не повторялись, пока не будут перебраны все числа из этого промежутка.

function createRandomIdFromRangeGenerator (min, max) {
  const previousValues = [];

  return function () {
    let currentValue = getRandomPositiveInteger(min, max);
    if (previousValues.length >= (max - min + 1)) {
      console.error('Перебраны все числа из диапазона от ' + min + ' до ' + max);
      return null;
    }
    while (previousValues.includes(currentValue)) {
      currentValue = getRandomPositiveInteger(min, max);
    }
    previousValues.push(currentValue);
    return currentValue;
  };
}
*/
