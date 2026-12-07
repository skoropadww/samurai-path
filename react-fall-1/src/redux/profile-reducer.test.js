import { describe, expect, it } from 'vitest'
import { addPostActionCreator, profileReducer } from './profile-reducer'

describe('profileReducer', () => {
  const state = {
    postsData: [
      { id: 1, massege: 'Hello, world!', likeCount: 10 },
      { id: 2, massege: 'Hi, how are you?', likeCount: 20 },
    ],
    profile: null,
    status: '',
  }

  it('adds a new post with the given text', () => {
    const action = addPostActionCreator('it-kamasutra.com')
    const newState = profileReducer(state, action)

    expect(newState.postsData.length).toBe(3)
    expect(newState.postsData[2].massege).toBe('it-kamasutra.com')
    expect(newState.postsData[2].likeCount).toBe(0)
  })

  it('does not mutate the previous state', () => {
    const action = addPostActionCreator('new post')
    const newState = profileReducer(state, action)

    expect(newState).not.toBe(state)
    expect(newState.postsData).not.toBe(state.postsData)
    expect(state.postsData.length).toBe(2)
  })

  it('sets user profile', () => {
    const profile = { userId: 2, fullName: 'samurai dimych' }
    const newState = profileReducer(state, {
      type: 'SET-USER-PROFILE',
      profile,
    })

    expect(newState.profile).toEqual(profile)
  })

  it('sets status', () => {
    const newState = profileReducer(state, {
      type: 'SET-STATUS',
      status: 'I am a samurai',
    })

    expect(newState.status).toBe('I am a samurai')
  })

  it('returns the same state for unknown action', () => {
    const newState = profileReducer(state, { type: 'UNKNOWN' })
    expect(newState).toBe(state)
  })
})
