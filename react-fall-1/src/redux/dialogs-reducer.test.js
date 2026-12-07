import { describe, expect, it } from 'vitest'
import { dialogsReducer, sendMessageActionCreator } from './dialogs-reducer'

describe('dialogsReducer', () => {
  const state = {
    dialogsData: [{ id: 1, name: 'Dimuchka', avatar: 'https://i.pravatar.cc/150?img=11' }],
    messagesData: [
      { id: 1, message: 'Hello' },
      { id: 2, message: 'How are you?' },
    ],
  }

  it('adds a new message with the given text', () => {
    const action = sendMessageActionCreator('yo')
    const newState = dialogsReducer(state, action)

    expect(newState.messagesData.length).toBe(3)
    expect(newState.messagesData[2].message).toBe('yo')
  })

  it('does not mutate the previous state', () => {
    const action = sendMessageActionCreator('immutable check')
    const newState = dialogsReducer(state, action)

    expect(newState).not.toBe(state)
    expect(newState.messagesData).not.toBe(state.messagesData)
    expect(state.messagesData.length).toBe(2)
  })

  it('returns the same state for unknown action', () => {
    const newState = dialogsReducer(state, { type: 'UNKNOWN' })
    expect(newState).toBe(state)
  })
})
