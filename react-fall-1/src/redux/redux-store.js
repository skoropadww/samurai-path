import { applyMiddleware, combineReducers, createStore } from 'redux'
import { thunk as thunkMiddleware } from 'redux-thunk'
import { reducer as formReducer } from 'redux-form'

import { appReducer } from './app-reducer'
import { authReducer } from './auth-reducer'
import { dialogsReducer } from './dialogs-reducer'
import { profileReducer } from './profile-reducer'
import { sidebarReducer } from './sidebar-reducer'
import { usersReducer } from './users-reducer'

/**
 * Корневой store приложения.
 * Ключи здесь = куски state, которые читают контейнеры через mapStateToProps.
 */
const rootReducer = combineReducers({
  profilePage: profileReducer,
  dialogsPage: dialogsReducer,
  sidebar: sidebarReducer,
  usersPage: usersReducer,
  auth: authReducer,
  form: formReducer, // обязательный ключ для redux-form
  app: appReducer,
})

const store = createStore(rootReducer, applyMiddleware(thunkMiddleware))

// Удобно смотреть state в DevTools консоли: window.store.getState()
window.store = store

export default store
