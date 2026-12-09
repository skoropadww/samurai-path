/**
 * Валидаторы для redux-form Field.
 * Возвращают строку ошибки или undefined, если всё ок.
 */

/** Поле обязательно для заполнения. */
export const required = (value) => {
  if (value) return undefined
  return 'Field is required'
}

/**
 * Фабрика валидатора максимальной длины.
 * Важно: безопасно обрабатывает undefined/пустое значение,
 * потому что redux-form вызывает все валидаторы сразу.
 */
export const maxLengthCreator = (maxLength) => (value) => {
  if (value && value.length > maxLength) {
    return `Max length is ${maxLength} symbols`
  }
  return undefined
}
