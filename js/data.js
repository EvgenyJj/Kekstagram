import {
  getRandomInteger,
  getRandomArrayElement,
  createIdNumber
} from './util.js';

const POSTS_COUNT = 25;

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = [
  'Ольга',
  'Мария',
  'Наталья',
  'Илья',
  'Евгений',
  'Денис',
  'Анастасия',
  'Николай'
];

const DESCRIPTIONS = [
  'Горный массив со снежными вершинами под голубым небом.',
  'Улыбающаяся девушка с каштановыми волосами на фоне городского парка.',
  'Рыжий кот спит на мягком сером пледе.',
  'Чашка горячего кофе и открытая книга на деревянном столе.'
];

const getCommentId = createIdNumber();
const getPostId = createIdNumber();

const createMessage = (elements) => {
  const countMessage = getRandomInteger(1, 2);

  const result = [];

  while (result.length < countMessage && result.length < elements.length) {
    const randomIndex = getRandomInteger(0, elements.length - 1);

    const randomItem = elements[randomIndex];

    if (!result.includes(randomItem)) {
      result.push(randomItem);
    }
  }

  return result.join(' ');
};

const createComment = () => ({
  id: getCommentId(),
  avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
  message: createMessage(MESSAGES),
  name: getRandomArrayElement(NAMES),
});

const createPicture = () => {
  const postId = getPostId();

  return {
    id: postId,
    url: `photos/${postId}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: Array.from({length: getRandomInteger(0, 10)}, createComment)
  };
};

const createPictures = () => Array.from({length: POSTS_COUNT}, createPicture);

export {createPictures};
