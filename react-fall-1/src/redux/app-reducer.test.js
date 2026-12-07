import { describe, expect, it } from 'vitest'
import { appReducer, initializedSuccess } from './app-reducer'

describe('appReducer', () => {
  it('sets initialized to true', () => {
    const state = { initialized: false }
    const newState = appReducer(state, initializedSuccess())
    expect(newState.initialized).toBe(true)
  })

  it('returns initial state when state is undefined', () => {
    const newState = appReducer(undefined, { type: 'UNKNOWN' })
    expect(newState).toEqual({ initialized: false })
  })
})
