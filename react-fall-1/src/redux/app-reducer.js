import { getAuthUserDataThunks } from './auth-reducer'

// ===================== Action types =====================
const INITIALIZED_SUCCESS = 'INITIALIZED_SUCCESS'

// ===================== Initial state =====================
const initialState = {
  initialized: false,
}

// ===================== Reducer =====================
/**
 * Редьюсер инициализации приложения.
 * Пока initialized === false, App показывает Preloader.
 */
export const appReducer = (state = initialState, action) => {
  switch (action.type) {
    case INITIALIZED_SUCCESS:
      return {
        ...state,
        initialized: true,
      }

    default:
      return state
  }
}

// ===================== Action creators =====================
export const initializedSuccess = () => ({
  type: INITIALIZED_SUCCESS,
})

// ===================== Thunks =====================
/**
 * Стартовая инициализация:
 * ждём проверку авторизации и только потом открываем UI.
 */
export const initializeApp = () => (dispatch) => {
  const promise = dispatch(getAuthUserDataThunks())

  Promise.all([promise]).then(() => {
    dispatch(initializedSuccess())
  })
}
