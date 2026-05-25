// МОДУЛЬ ФОРМЫ ЗАГРУЗКИ ФОТО

import { initScaleControls } from './formEditImg.js';



// нахожу кнопку загрузки нового фото
let inputUploadImg = document.querySelector('.img-upload__input');

// нахожу форму редактирования фото
let formEditingImg = document.querySelector('.img-upload__overlay');

// нахожу кнопку закрытия редкатирования фото
let buttonCancel = document.querySelector('.img-upload__cancel');

// нашел контейнер для вставки фото
let imgPreview = formEditingImg.querySelector('.img-upload__preview');



// ...START... Событие клика по загрузке фото
inputUploadImg.addEventListener('change', () => {

  // получаю выбранное фото и создаю временный URL из выбранного фото
  let fileSelected = inputUploadImg.files[0];
  let imageUrl = URL.createObjectURL(fileSelected);

  // нахожу само фото которое нужно заменить и меняю её src на созданный url из выбраного фото
  let imgPreviewElement = imgPreview.querySelector('img');
  imgPreviewElement.src = imageUrl;

  // добавляю новое выбранное фото в контейнер
  imgPreview.appendChild(imgPreviewElement);

  console.log('нажал загрузить');

  // вставил функция изменения масштата
  initScaleControls(formEditingImg);

  formEditingImg.classList.remove('hidden');
  document.body.classList.add('modal-open')
});
// ...FINISH...



// ...START... событие клика по закрытию формы загрузки фото
buttonCancel.addEventListener('click', () => {

  console.log('нажал закрыть')
  formEditingImg.classList.add('hidden');
  document.body.classList.remove('modal-open');
  inputUploadImg.value = '';

})
// ...FINISH...



export { inputUploadImg, formEditingImg };

