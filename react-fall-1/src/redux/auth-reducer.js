import { stopSubmit } from 'redux-form'
import { authAPI, profileAPI } from '../api/api'

// ===================== Action types =====================
const SET_USER_DATA = 'SET-USER-DATA'
const TOGGLE_IS_FETCHING = 'TOGGLE-IS-FETCHING'

// ===================== Initial state =====================
const initialState = {
  userId: null,
  login: null,
  email: null,
  photoUrl: null,
  isAuth: false,
  isFetching: false,
}

// ===================== Reducer =====================
/** Редьюсер авторизации: данные текущего пользователя и флаг isAuth. */
export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER_DATA:
      return {
        ...state,
        ...action.payload,
      }

    case TOGGLE_IS_FETCHING:
      return {
        ...state,
        isFetching: action.isFetching,
      }

    default:
      return state
  }
}

// ===================== Action creators =====================
/** Записать / очистить данные авторизованного пользователя. */
const setAuthUserData = (userId, login, email, photoUrl, isAuth) => ({
  type: SET_USER_DATA,
  payload: { userId, login, email, photoUrl, isAuth },
})

export const toggleIsFetching = (isFetching) => ({
  type: TOGGLE_IS_FETCHING,
  isFetching,
})

// ===================== Thunks =====================
/**
 * Проверить сессию через auth/me.
 * Возвращает Promise — это нужно для initializeApp (ждать auth перед показом UI).
 */
export const getAuthUserDataThunks = () => (dispatch) => {
  return authAPI
    .me()
    .then((data) => {
      dispatch(toggleIsFetching(false))

      if (data.resultCode === 0) {
        const { id, login, email } = data.data
        dispatch(setAuthUserData(id, login, email, null, true))

        // Дополнительно подтягиваем аватар из профиля
        return profileAPI
          .getProfile(id)
          .then((profile) => {
            const photoUrl = profile.photos?.small || profile.photos?.large || null
            dispatch(setAuthUserData(id, login, email, photoUrl, true))
          })
          .catch(() => {})
      }
    })
    .catch(() => {
      dispatch(toggleIsFetching(false))
    })
}

/** Логин. При ошибке сервера кладём сообщение в redux-form через stopSubmit. */
export const loginThunks = (email, password, rememberMe) => (dispatch) => {
  authAPI
    .login(email, password, rememberMe)
    .then((data) => {
      if (data.resultCode === 0) {
        dispatch(getAuthUserDataThunks())
        return
      }

      const messages = data.messages.length > 0 ? data.messages.join(', ') : 'Some error'
      dispatch(stopSubmit('login', { _error: messages }))
    })
}

/** Выход: очищаем auth-данные после успешного logout на сервере. */
export const logoutThunks = () => (dispatch) => {
  authAPI.logout().then((data) => {
    if (data.resultCode === 0) {
      dispatch(setAuthUserData(null, null, null, null, false))
    }
  })
}
