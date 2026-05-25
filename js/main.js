// МОДУЛЬ ВХОДА С ОСНОВНОЙ ФУНКЦИЕЙ ГЕНЕРАЦИИ ОБЪЕКТОВ ФОТОГРАФИЙ

import { generateRandomComments, generateDescriptions } from './util.js';
import { descriptions, getRandomNumber } from './data.js';
import { sectionPictures } from './renderingpictures.js';
import { sectionBigPictures, buttonBigPictureCancel } from './rendBigPictures.js';
import { formEditingImg, inputUploadImg } from './formLoadingImg.js';
import { initScaleControls } from './formEditImg.js';
import { sliderElement, sliderValue, imgPreviewElement } from './slider.js';
import { form, inputHashtag, hashtagRegex, pristine } from './formValidation.js';

fetch('https://32.javascript.htmlacademy.pro/kekstagram/data')

.then((response) => response.json())
.then((data) => console.log(data))

