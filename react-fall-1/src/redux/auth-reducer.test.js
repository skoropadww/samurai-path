import { describe, expect, it } from 'vitest'
import { authReducer, toggleIsFetching } from './auth-reducer'

describe('authReducer', () => {
  const state = {
    userId: null,
    login: null,
    email: null,
    photoUrl: null,
    isAuth: false,
    isFetching: false,
  }

  it('sets auth user data', () => {
    const newState = authReducer(state, {
      type: 'SET-USER-DATA',
      payload: {
        userId: 43,
        login: 'Vilat',
        email: 'skoropadww@gmail.com',
        photoUrl: null,
        isAuth: true,
      },
    })

    expect(newState.isAuth).toBe(true)
    expect(newState.userId).toBe(43)
    expect(newState.login).toBe('Vilat')
    expect(newState.email).toBe('skoropadww@gmail.com')
  })

  it('clears auth user data on logout payload', () => {
    const loggedIn = {
      ...state,
      userId: 43,
      login: 'Vilat',
      email: 'skoropadww@gmail.com',
      isAuth: true,
    }

    const newState = authReducer(loggedIn, {
      type: 'SET-USER-DATA',
      payload: {
        userId: null,
        login: null,
        email: null,
        photoUrl: null,
        isAuth: false,
      },
    })

    expect(newState.isAuth).toBe(false)
    expect(newState.userId).toBe(null)
    expect(newState.login).toBe(null)
  })

  it('toggles isFetching', () => {
    const newState = authReducer(state, toggleIsFetching(true))
    expect(newState.isFetching).toBe(true)
  })
})
