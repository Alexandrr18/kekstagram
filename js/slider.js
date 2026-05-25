// МОДУЛЬ СОЗДАНИЯ СЛАЙДЕРА


// нахожу контейнер со слайдером
let containElementSlider = document.querySelector('.img-upload__effect-level');

// нахожу div куда буду добавлять слайдер
let sliderElement = document.querySelector('.effect-level__slider');

// нахожу поле куда будет записываться значения слайдера
let sliderValue = document.querySelector('.effect-level__value');

// нашел фото которое нужно изменять
let imgPreviewElement = document.querySelector('.img-upload__preview img');

// нахожу список эффектов
let effectsList = document.querySelector('.effects__list');

// нахожу все элементы списка эффектов
let effectsItem = effectsList.querySelectorAll('.effects__item input');


// создаю слайдер с помощью сторонней библиотеки
noUiSlider.create(sliderElement, {
  range: {
    min: 0,
    max: 100,
  },
  start: 100,
  step: 1,
  connect: 'lower',
});

// вешаю на слайдер событие передвижения ползунка слайдера
sliderElement.noUiSlider.on('update', () => {
  let currentValue = sliderElement.noUiSlider.get();
  sliderValue.value = currentValue;
})

// прохожу по эффектам циклом и вешаю событие клика
effectsItem.forEach((element) => {

  element.addEventListener('click', () => {

    // удаляю все предыдущие эффекты
    if (imgPreviewElement) {
      imgPreviewElement.style.filter = 'none';
    }

    // показываю или скрываю слайдер
    if (element.id === 'effect-none') {
      containElementSlider.classList.add('hidden');
    } else {
      containElementSlider.classList.remove('hidden');
    }

    // вешаю эффект хром
    if (element.id === 'effect-chrome') {
      sliderElement.noUiSlider.updateOptions({
        range: {min: 0, max: 1},
        start: 1,
        step: 0.1,
      });

      // удаляю предыдущий обработчик чтоб избежать дублирования
      sliderElement.noUiSlider.off('update');

      // вешаю новый обработчик для установки эффекта хром
      sliderElement.noUiSlider.on('update', () => {
        let currentValue = sliderElement.noUiSlider.get();
        sliderValue.value = currentValue;
        imgPreviewElement.style.filter = `grayscale(${currentValue})`;
      });
      console.log('кликнул на хром')
    }

    // вешаю эффект сепия
    if (element.id === 'effect-sepia') {
      sliderElement.noUiSlider.updateOptions({
        range: {min: 0, max: 1},
        start: 1,
        step: 0.1,
      });

      // удаляю предыдущий обработчик чтоб избежать дублирования
      sliderElement.noUiSlider.off('update');

      //вешаю новый обработчик для установки эффекта сепия
      sliderElement.noUiSlider.on('update', () => {
        let currentValue = sliderElement.noUiSlider.get();
        sliderValue.value = currentValue;
        imgPreviewElement.style.filter = `sepia(${currentValue})`;
      });
      console.log('кликнул на сепия')
    }

    // вешаю эффект марвин
    if (element.id === 'effect-marvin') {
      sliderElement.noUiSlider.updateOptions({
        range: {min: 0, max: 100},
        start: 100,
        step: 1,
        format: {
          to: function (value) {return Math.round(value) + '%'},
          from: function (value) {return Number(value.replace('%', ''))}
      }
      });

      // удаляю предыдущий обработчик чтоб избежать дублирования
      sliderElement.noUiSlider.off('update');

      //вешаю новый обработчик для установки эффекта марвин
      sliderElement.noUiSlider.on('update', () => {
        let currentValue = sliderElement.noUiSlider.get();
        sliderValue.value = currentValue;
        imgPreviewElement.style.filter = `invert(${currentValue})`;
      });
      console.log('кликнул на марвин')
    }

    // вешаю эффект фобос
    if (element.id === 'effect-phobos') {
      sliderElement.noUiSlider.updateOptions({
        range: {min: 0, max: 3},
        start: 3,
        step: 0.1,
        format: {
          to: function (value) {return Math.round(value) + 'px'},
          from: function (value) {return Number(value.replace('px', ''))}
      }
      });

      // удаляю предыдущий обработчик чтоб избежать дублирования
      sliderElement.noUiSlider.off('update');

      //вешаю новый обработчик для установки эффекта фобос
      sliderElement.noUiSlider.on('update', () => {
        let currentValue = sliderElement.noUiSlider.get();
        sliderValue.value = currentValue;
        imgPreviewElement.style.filter = `blur(${currentValue})`;
      });
      console.log('кликнул на фобос')
    }

    // вешаю эффект зной
    if (element.id === 'effect-heat') {
      sliderElement.noUiSlider.updateOptions({
        range: {min: 1, max: 3},
        start: 3,
        step: 0.1,
      });

      // удаляю предыдущий обработчик чтоб избежать дублирования
      sliderElement.noUiSlider.off('update');

      //вешаю новый обработчик для установки эффекта зной
      sliderElement.noUiSlider.on('update', () => {
        let currentValue = sliderElement.noUiSlider.get();
        sliderValue.value = currentValue;
        imgPreviewElement.style.filter = `brightness(${currentValue})`;
      });
      console.log('кликнул на зной')
    }

  })

})


export { sliderElement, sliderValue, imgPreviewElement };


