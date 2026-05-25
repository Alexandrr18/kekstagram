// МОДУЛЬ С ФУНКЦИЯМИ ПО ГЕНЕРАЦИИ СЛУЧАЙНОГО КОММЕНТАРИЯ И ГЕНЕРАЦИИ СЛУЧАЙНЫХ КОММЕНТАРИЕВ

import { getRandomNumber, comments, names, descriptions } from './data.js';

/** Функция по получению случайного комментария */
function getRandomComment() {
  const id = getRandomNumber(1, 1000)
  const avatar = `img/avatar-${getRandomNumber(1, 6)}.svg`
  const message = comments[getRandomNumber(0, comments.length - 1)]
  const name = names[getRandomNumber(0, names.length - 1)]

  return {
    id,
    avatar,
    message,
    name,
  }
}

/** Функция генерации рандомных комментариев */
function generateRandomComments() {
  const data = []
  const randCount = getRandomNumber(0, 30)

  if (!randCount) return data

  for (let i = randCount; i !== 0; i--) {
    data.push(getRandomComment())
  }

  return data
}

/**
 * Функция по генерации  массива объектов описания фотографий
 * @count какое кол-во инструкций сгенерировать
 * */
function generateDescriptions(count = 25) {
  const data = []

  for (let i = 1; i <= count; i++) {
    data.push({
      id: i,
      url: `photos/${i}.jpg`,
      description: descriptions[i - 1],
      likes: getRandomNumber(15, 200),
      comments: generateRandomComments(),
    })
  }

  return data
}


export {generateRandomComments, generateDescriptions};
