// МОДУЛЬ ДОБАВЛЕНИЯ МИНИ ФОТО НА СТРАНИЦУ

import { generateDescriptions } from './util.js';

// нашли элемент куда будем добавлять фото
let sectionPictures = document.querySelector('.pictures');

// нашли шаблон по которому будет генерировать фото
let templatePictures = document.querySelector('#picture').content.querySelector('.picture');

// сделал фрагмент для временного хранения сгенерированных фото
let fragmentPictures = document.createDocumentFragment();

// функцию по генерации объектов из файла util скопировал в переменную
let generatePictures = generateDescriptions();

// прохожусь по сгенерированному массиву фото, который взяли из файла api.js
generatePictures.forEach((element) => {

  // создаю копию шаблона и создаю переменнуя для поиска img в копиии шаблона чтоб поменять там src и alt
  let clonePictureElement = templatePictures.cloneNode(true);
  let clonePictureImg = clonePictureElement.querySelector('.picture__img');

  // заполняю шаблон значениями свойств сгенерированного объекта из файла util
  clonePictureImg.src = element.url;
  clonePictureImg.alt = element.description;

  clonePictureElement.querySelector('.picture__likes').textContent = element.likes;
  clonePictureElement.querySelector('.picture__comments').textContent = element.comments.length;

  // добавляю копии шаблона уже с заполненными данными во фрагмент
  fragmentPictures.append(clonePictureElement);

})


// добавляю фрагмент с данными в секцию где будут лежать фото
sectionPictures.append(fragmentPictures);



export { sectionPictures, generatePictures };










