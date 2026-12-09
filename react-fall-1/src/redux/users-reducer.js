import { usersAPI } from '../api/api'

// ===================== Action types =====================
const FOLLOW = 'FOLLOW'
const UNFOLLOW = 'UNFOLLOW'
const SET_USERS = 'SET_USERS'
const SET_CURRENT_PAGE = 'SET_CURRENT_PAGE'
const SET_TOTAL_USERS_COUNT = 'SET_TOTAL_USERS_COUNT'
const TOGGLE_IS_FETCHING = 'TOGGLE_IS_FETCHING'
const TOGGLE_IS_FOLLOWING_IN_PROGRESS = 'TOGGLE_IS_FOLLOWING_IN_PROGRESS'

// ===================== Initial state =====================
const initialState = {
  users: [],
  pageSize: 4,
  totalUsersCount: 0,
  currentPage: 1,
  isFetching: false,
  followingInProgress: [],
}

// ===================== Reducer =====================
/** Редьюсер списка пользователей: пагинация, follow/unfollow, лоадеры. */
export const usersReducer = (state = initialState, action) => {
  switch (action.type) {
    case FOLLOW:
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === action.userId ? { ...user, followed: true } : user,
        ),
      }

    case UNFOLLOW:
      return {
        ...state,
        users: state.users.map((user) =>
          user.id === action.userId ? { ...user, followed: false } : user,
        ),
      }

    case SET_USERS:
      return {
        ...state,
        users: action.users,
      }

    case SET_CURRENT_PAGE:
      return {
        ...state,
        currentPage: action.currentPage,
      }

    case SET_TOTAL_USERS_COUNT:
      return {
        ...state,
        totalUsersCount: action.totalUsersCount,
      }

    case TOGGLE_IS_FETCHING:
      return {
        ...state,
        isFetching: action.isFetching,
      }

    // Блокируем кнопку follow/unfollow, пока идёт запрос по конкретному userId
    case TOGGLE_IS_FOLLOWING_IN_PROGRESS:
      return {
        ...state,
        followingInProgress: action.isFollowingInProgress
          ? [...state.followingInProgress, action.userId]
          : state.followingInProgress.filter((id) => id !== action.userId),
      }

    default:
      return state
  }
}

// ===================== Action creators =====================
export const acceptFollow = (userId) => ({
  type: FOLLOW,
  userId,
})

export const acceptUnfollow = (userId) => ({
  type: UNFOLLOW,
  userId,
})

export const setUsers = (users) => ({
  type: SET_USERS,
  users,
})

export const setCurrentPage = (currentPage) => ({
  type: SET_CURRENT_PAGE,
  currentPage,
})

export const setTotalUsersCount = (totalUsersCount) => ({
  type: SET_TOTAL_USERS_COUNT,
  totalUsersCount,
})

export const toggleIsFetching = (isFetching) => ({
  type: TOGGLE_IS_FETCHING,
  isFetching,
})

export const toggleIsFollowingInProgress = (isFollowingInProgress, userId) => ({
  type: TOGGLE_IS_FOLLOWING_IN_PROGRESS,
  isFollowingInProgress,
  userId,
})

// ===================== Thunks =====================
/** Загрузить страницу пользователей. */
export const getUsersThunkCreator = (pageNumber, pageSize) => (dispatch) => {
  dispatch(toggleIsFetching(true))

  usersAPI
    .getUsers(pageNumber, pageSize)
    .then((data) => {
      dispatch(toggleIsFetching(false))
      dispatch(setUsers(data.items))
      dispatch(setTotalUsersCount(data.totalCount))
    })
    .catch((error) => {
      dispatch(toggleIsFetching(false))
      console.error('Не удалось загрузить пользователей', error)
    })
}

/**
 * Общий поток follow/unfollow:
 * 1) блокируем кнопку
 * 2) вызываем API
 * 3) при успехе обновляем state
 * 4) при ошибке сверяем актуальный followed с сервером
 */
const followUnfollowFlow = (dispatch, userId, apiMethod, actionCreator) => {
  dispatch(toggleIsFollowingInProgress(true, userId))

  apiMethod(userId)
    .then((data) => {
      if (data.resultCode === 0) {
        dispatch(actionCreator(userId))
        return
      }

      // followed в списке мог устареть (например, подписались с другой вкладки)
      return usersAPI.isFollowed(userId).then((isFollowed) => {
        dispatch(isFollowed ? acceptFollow(userId) : acceptUnfollow(userId))
      })
    })
    .catch((error) => {
      console.error('Не удалось изменить подписку', error)
    })
    .finally(() => {
      dispatch(toggleIsFollowingInProgress(false, userId))
    })
}

/** Подписаться на пользователя. */
export const follow = (userId) => (dispatch) => {
  followUnfollowFlow(dispatch, userId, usersAPI.follow, acceptFollow)
}

/** Отписаться от пользователя. */
export const unfollow = (userId) => (dispatch) => {
  followUnfollowFlow(dispatch, userId, usersAPI.unfollow, acceptUnfollow)
}
