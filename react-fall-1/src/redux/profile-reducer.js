import { profileAPI } from '../api/api'

// ===================== Action types =====================
const ADD_POST = 'ADD-POST'
const SET_USER_PROFILE = 'SET-USER-PROFILE'
const SET_STATUS = 'SET-STATUS'

// ===================== Initial state =====================
const initialState = {
  postsData: [
    { id: 1, massege: 'Hello, world!', likeCount: 10 },
    { id: 2, massege: 'Hi, how are you?', likeCount: 20 },
    { id: 3, massege: 'I am fine, thank you!', likeCount: 30 },
  ],
  profile: null,
  status: '',
}

// ===================== Reducer =====================
/** Редьюсер страницы профиля: посты, данные профиля и статус. */
export const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_POST: {
      const newPost = {
        id: Date.now(),
        massege: action.newPostText,
        likeCount: 0,
      }

      return {
        ...state,
        postsData: [...state.postsData, newPost],
      }
    }

    case SET_USER_PROFILE:
      return {
        ...state,
        profile: action.profile,
      }

    case SET_STATUS:
      return {
        ...state,
        status: action.status,
      }

    default:
      return state
  }
}

// ===================== Action creators =====================
/** Добавить новый пост. Текст приходит из redux-form. */
export const addPostActionCreator = (newPostText) => ({
  type: ADD_POST,
  newPostText,
})

/** Сохранить профиль пользователя, пришедший с API. */
const setUserProfile = (profile) => ({
  type: SET_USER_PROFILE,
  profile,
})

/** Сохранить статус пользователя. */
const setStatus = (status) => ({
  type: SET_STATUS,
  status,
})

// ===================== Thunks =====================
/** Загрузить профиль по userId. */
export const getUserProfileThunks = (userId) => (dispatch) => {
  profileAPI
    .getProfile(userId)
    .then((data) => {
      dispatch(setUserProfile(data))
    })
    .catch((error) => {
      console.error('Не удалось загрузить профиль:', error)
    })
}

/** Загрузить статус по userId. */
export const getStatusThunks = (userId) => (dispatch) => {
  profileAPI
    .getStatus(userId)
    .then((data) => {
      dispatch(setStatus(data))
    })
    .catch((error) => {
      console.error('Не удалось загрузить статус:', error)
    })
}

/** Обновить статус текущего пользователя. */
export const updateStatusThunks = (status) => (dispatch) => {
  profileAPI
    .updateStatus(status)
    .then((data) => {
      if (data.resultCode === 0) {
        dispatch(setStatus(status))
      }
    })
    .catch((error) => {
      console.error('Не удалось обновить статус:', error)
    })
}
