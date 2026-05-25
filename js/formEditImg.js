// МОДУЛЬ ФОРМЫ ИЗМЕНЕНИЯ ЭФФЕКТОВ ФОТО

import { formEditingImg } from './formLoadingImg.js';


let initScaleControls = (formEditingImg) => {

// нашел контейнер для изменения размера фото
const imgScale = formEditingImg.querySelector('.img-upload__scale');

// нашел кнопку уменьшения фото
const buttonSmaller = imgScale.querySelector('.scale__control--smaller');

// нашел кнопку увеличения фото
const buttonBigger = imgScale.querySelector('.scale__control--bigger');

// нашел поле где отображается текущий масштаб
const valueScale = imgScale.querySelector('.scale__control--value');

// нашел фото которое нужно масштабировать
const imgPreviewElement = formEditingImg.querySelector('.img-upload__preview img');

// устанавливаю изначальный масштаб для фото
let currentScale = 100;

// функция изменения значания масштаба
const applyScale = () => {
  valueScale.value = `${currentScale}%`;
  if (imgPreviewElement) {
    imgPreviewElement.style.transform = `scale(${currentScale/100})`;
  }
};

// событие клик на уменьшение масштаба фото
buttonSmaller.addEventListener('click', () => {
  if (currentScale > 25) {
    currentScale = currentScale - 25;
    applyScale();
    console.log('кликнул на минус')
  }
})


// событие клик на увеличение масштаба фото
buttonBigger.addEventListener('click', () => {
  if (currentScale < 100) {
    currentScale = currentScale + 25;
    applyScale();
    console.log('кликнул на плюс')
  }
})
}


export { initScaleControls };


