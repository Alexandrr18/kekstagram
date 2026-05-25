// МОДУЛЬ ВАЛИДАЦИИ ФОРМЫ

// нахожу форму для редкатированеия изображения и описания...
const form = document.querySelector('.img-upload__form');

// нахожу поле ввода для хештега и комментария
const inputHashtag = form.querySelector('.text__hashtags');
const inputComment = form.querySelector('.text__description');

// создаю регулярное выражение для проверки ввода хештега и комментария
const hashtagRegex = /^#[a-zа-яё0-9]{1,19}$/i;
const commentRegex = /^.{0,140}$/;

// скармливаю пристину форму проверки
const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper', // класс где будут отображаться ошибки
  errorTextParent: 'img-upload__field-wrapper', // класс куда будет вставлен текст ошибки
  errorTextClass: 'img-upload__field-wrapper--error' // класс для текста ошибки
});

// создаю функцию валидации хештега
function validateHashtag (value) {

  // если поле ввода хештега пустое то пропускаем
  if (!value) return true;

  // разделяю введеные данные пробелом
  const hashtag = value.trim().split(' ');

  // возвращаю хештег если он соответствует регулярному выражению
  return hashtag.every((tag) => {
    if(!hashtagRegex.test(tag)) {
      return false;
    }
    return true;
});
};


// созадю функцию валидации комментария
function validateComment (value) {

  // если поле ввода комментария пустое то пропускаем
  if (!value) return true;

  // возвращаю проверенную длинну коментария
  return commentRegex.test(value);
};

// добавляю валидатор на хештег и на комментарий
pristine.addValidator(
  inputHashtag,
  validateHashtag,
  'Хештег должен начнаться с # от 1 до 19 символов'
);

pristine.addValidator(
  inputComment,
  validateComment,
  'Комментарий может быть не длиннее 140 символов'
);

// вешаю событие на форму
form.addEventListener('submit', (evt) => {
  evt.preventDefault();
  const isValid = pristine.validate();
  if(isValid) {
    form.submit();
    console.log('Форма валидна, можно отправлять');
  } else {
    console.log('Форма не валидна, нельзя отправлять');
  }

});


export { form, inputHashtag, inputComment, commentRegex,  hashtagRegex, pristine };
