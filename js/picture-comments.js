import { createElement } from './util.js';

const commentsContainer = document.querySelector('.social__comments');

const createComment = ({avatar, name, message}) => {
  const comment = createElement('li', 'social__comment');

  const commentAvatar = createElement('img', 'social__picture');
  commentAvatar.src = avatar;
  commentAvatar.alt = name;
  commentAvatar.width = 35;
  commentAvatar.height = 35;

  const commentText = createElement('p', 'social__text');
  commentText.textContent = message;

  comment.append(commentAvatar, commentText);

  return comment;
};

const renderComments = (comments) => {
  commentsContainer.innerHTML = '';

  const fragment = document.createDocumentFragment();
  comments.forEach((comment) => {
    const commentElement = createComment(comment);
    fragment.append(commentElement);
  });

  commentsContainer.append(fragment);
};

export {renderComments};
