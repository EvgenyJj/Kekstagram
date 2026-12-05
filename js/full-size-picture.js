import { isEscapeKey } from './util.js';
import { renderComments } from './picture-comments.js';

const body = document.querySelector('body');
const fullSizePicture = document.querySelector('.big-picture');
const closeButtonFullSizePicture = fullSizePicture.querySelector('.big-picture__cancel');
const commentCount = fullSizePicture.querySelector('.social__comment-count');
const commentsLoaderButton = fullSizePicture.querySelector('.comments-loader');

const renderFullSizePicture = ({url, likes, description}) => {
  fullSizePicture.querySelector('.big-picture__img img').src = url;
  fullSizePicture.querySelector('.big-picture__img img').alt = description;
  fullSizePicture.querySelector('.likes-count').textContent = likes;
  fullSizePicture.querySelector('.social__caption').textContent = description;
};

function onEscKeydown (evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeFullSizePicture();
  }
}

function onCloseButtonClick () {
  closeFullSizePicture();
}

function closeFullSizePicture () {
  fullSizePicture.classList.add('hidden');
  body.classList.remove('modal-open');

  closeButtonFullSizePicture.removeEventListener('click', onCloseButtonClick);
  document.removeEventListener('keydown', onEscKeydown);
}

function openFullSizePicture (data) {
  fullSizePicture.classList.remove('hidden');
  body.classList.add('modal-open');
  commentCount.classList.add('hidden');
  commentsLoaderButton.classList.add('hidden');

  closeButtonFullSizePicture.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onEscKeydown);

  renderFullSizePicture(data);
  renderComments(data.comments);
}

export {openFullSizePicture};
