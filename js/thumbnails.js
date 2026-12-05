import { openFullSizePicture } from './full-size-picture.js';

const thumbnailTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');
const thumbnailsContainer = document.querySelector('.pictures');

const createThumbnail = (data) => {
  const {url, description, likes, comments} = data;
  const thumbnail = thumbnailTemplate.cloneNode(true);

  thumbnail.querySelector('.picture__img').src = url;
  thumbnail.querySelector('.picture__img').alt = description;
  thumbnail.querySelector('.picture__likes').textContent = likes;
  thumbnail.querySelector('.picture__comments').textContent = comments.length;

  thumbnail.addEventListener('click', () => {
    openFullSizePicture(data);
  });

  return thumbnail;
};

const renderThumbnails = (thumbnails) => {
  const thumbnailsFragment = document.createDocumentFragment();

  thumbnails.forEach((thumbnail) => {
    const thumbnailElement = createThumbnail(thumbnail);

    thumbnailsFragment.append(thumbnailElement);
  });

  thumbnailsContainer.append(thumbnailsFragment);
};

export {renderThumbnails};
