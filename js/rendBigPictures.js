import { sectionPictures, generatePictures } from './renderingpictures.js';

// МОДУЛЬ ОТКРЫТИЯ БОЛЬШОГО ФОТО

// нашел секцию куда будем добавлять фото
let sectionBigPictures = document.querySelector('.big-picture');

// нашел мини фото на которые будем кликать
let miniPicture = sectionPictures.querySelectorAll('.picture');

// нашел кнопку закрытия большого окна с фото
let buttonBigPictureCancel = document.querySelector('.big-picture__cancel');

// блок куда вставляются комментарии под большим фото
let commentsBigPicture = document.querySelector('.social__comments');

// нашел биг-фото
let bigPictureImg = sectionBigPictures.querySelector('.big-picture__img img');

// нашел количество лайков
let likesCount = sectionBigPictures.querySelector('.likes-count');

// нашел кол-во показанных комментариев
let commentsCountShow = sectionBigPictures.querySelector('.social__comment-shown-count');

// нашел общее кол-во показанных комментариев
let commentsCountTotal = sectionBigPictures.querySelector('.social__comment-total-count');

// нашел элемент описаниф фотографии
let socialCaption = sectionBigPictures.querySelector('.social__caption');

// нашел кнопку 'загрузить еще'
let buttonDownload = sectionBigPictures.querySelector('.social__comments-loader');

// создаю оюъект для хранения текущего индекса комментария каждой фото
let currentComment = {};




// ...START... СОБЫТИЕ КЛИКА ПО МИНИ-ФОТО, ОТКРЫВАЕТ БИГ-ФОТО
miniPicture.forEach((picture, index) => {
  picture.addEventListener('click', (evt) => {
    evt.preventDefault();

    sectionBigPictures.classList.remove('hidden');
    console.log('нажал на мини-фото')
    document.body.classList.add('modal-open')

    // получаем индекс фотографии из массифа из файла renderingpictures
    let pictureElement = generatePictures[index];

    // нахожу мини-фото, находим у мини-фото src, находим биг-фото, меняю src биг-фото на src мини-фото
    let miniPictureImg = picture.querySelector('.picture__img');
    let srcMiniPictureImg = miniPictureImg.src;
    bigPictureImg.src = srcMiniPictureImg;

    // добавляем описание фотографии
    socialCaption.textContent = pictureElement.description;

    // нахожу в мини кол-во лайков, приравниваю кол-во лайков в биг-фото как в мини-фото
    let likesMiniPicture = picture.querySelector('.picture__likes').textContent;
    likesCount.textContent = likesMiniPicture;

    // нахожу в мини кол-во комментариев, приравниваю кол-во комментариев в биг-фото как в мини-фото
    let commentsCountShowMiniPicture = picture.querySelector('.picture__comments').textContent;
    commentsCountShow.textContent = commentsCountShowMiniPicture;

    // нахожу в мини кол-во комментариев общее, приравниваю кол-во комментариев в биг-фото как в мини-фото
    let commentsCountTotalMiniPicture = picture.querySelector('.picture__comments').textContent;
    commentsCountTotal.textContent = commentsCountTotalMiniPicture;

    // очищаю блок комментариев чтоб вставить туда новые
    commentsBigPicture.innerHTML = '';

    // сбрасываю текущий индекс комментария для фото
    currentComment[index] = 5;

    // создаю новый массив комментариев чтоб показывал только первые 5 элементов, прохожу по этому массиву добавляя в него данные
    let commentShow = pictureElement.comments.slice(0, 5);
    commentShow.forEach((comment) => {
      let commentElement = document.createElement('li');
      commentElement.classList.add('social__comment');

      let commentImg = document.createElement('img');
      commentImg.classList.add('social__picture');
      commentImg.src = comment.avatar;
      commentImg.alt = comment.name;
      commentImg.width = 35;
      commentImg.height = 35;
      commentElement.appendChild(commentImg);

      let commentParagraph = document.createElement('p');
      commentParagraph.classList.add('social__text');
      commentParagraph.textContent = comment.message;
      commentElement.appendChild(commentParagraph);

      commentsBigPicture.appendChild(commentElement);
    })
    // добавляю обновление числа показанных комментариев
    commentsCountShow.textContent = Math.min(5, pictureElement.comments.length);
  })
})
// ...FINISH...

// ...START... СОБЫТИЕ КЛИКА НА КНОПКУ 'ПОКАЗАТЬ ЕЩЕ'
buttonDownload.addEventListener('click', () => {
    // Нахожу индекс текущей открытой фотографии
    let currentPictureIndex = Array.from(miniPicture).findIndex(picture =>
        picture.querySelector('.picture__img').src === bigPictureImg.src
    );

    if (currentPictureIndex !== -1) {
        let pictureElement = generatePictures[currentPictureIndex];

        // Получаю текущий индекс комментария для этой фотографии
        let startIndex = currentComment[currentPictureIndex] || 0;
        let endIndex = startIndex + 5;

        // Показываю следующие 5 комментариев и прохожу по ним циклом создавая такие же комментарии и набивая их данными
        let nextComments = pictureElement.comments.slice(startIndex, endIndex);
        nextComments.forEach((comment) => {
            let commentElement = document.createElement('li');
            commentElement.classList.add('social__comment');

            let commentImg = document.createElement('img');
            commentImg.classList.add('social__picture');
            commentImg.src = comment.avatar;
            commentImg.alt = comment.name;
            commentImg.width = 35;
            commentImg.height = 35;
            commentElement.appendChild(commentImg);

            let commentParagraph = document.createElement('p');
            commentParagraph.classList.add('social__text');
            commentParagraph.textContent = comment.message;
            commentElement.appendChild(commentParagraph);

            commentsBigPicture.appendChild(commentElement);
        });

        // Обновляеютекущий индекс комментария для этой фотографии
        currentComment[currentPictureIndex] = endIndex;

        // добавляю обновление числа показанные комментариев
        commentsCountShow.textContent = currentComment[currentPictureIndex];

        // Проверяю, если все комментарии уже показаны, скрываю кнопку
        if (currentComment[currentPictureIndex] >= pictureElement.comments.length) {
            buttonDownload.style.display = 'none';
        }
    }
});
// ...FINISH...



// ...START... СОБЫТИЕ КЛИКА НА КРЕСТИК, ЗАКРЫВАЕТ БИГ-ФОТО
buttonBigPictureCancel.addEventListener('click', () => {
  sectionBigPictures.classList.add('hidden');

})
/// ...FINISH...



// ...START... СОБЫТИЕ НАЖАТИЯ НА КЛАВИШУ ESCAPE, ЗАКРЫВАЕТ БИГ-ФОТО
document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !sectionBigPictures.classList.contains('hidden')) {

    sectionBigPictures.classList.add('hidden');
  }

})
// ...FINISH...


export {sectionBigPictures, buttonBigPictureCancel, commentsBigPicture}



