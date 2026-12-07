import { describe, expect, it } from 'vitest'
import {
  acceptFollow,
  acceptUnfollow,
  setCurrentPage,
  setTotalUsersCount,
  setUsers,
  toggleIsFetching,
  toggleIsFollowingInProgress,
  usersReducer,
} from './users-reducer'

describe('usersReducer', () => {
  const state = {
    users: [
      { id: 0, name: 'Dimych', followed: false },
      { id: 1, name: 'Viktor', followed: true },
    ],
    pageSize: 4,
    totalUsersCount: 0,
    currentPage: 1,
    isFetching: false,
    followingInProgress: [],
  }

  it('follows a user', () => {
    const newState = usersReducer(state, acceptFollow(0))
    expect(newState.users[0].followed).toBe(true)
    expect(newState.users[1].followed).toBe(true)
  })

  it('unfollows a user', () => {
    const newState = usersReducer(state, acceptUnfollow(1))
    expect(newState.users[1].followed).toBe(false)
    expect(newState.users[0].followed).toBe(false)
  })

  it('sets users list', () => {
    const users = [{ id: 10, name: 'New', followed: false }]
    const newState = usersReducer(state, setUsers(users))
    expect(newState.users).toEqual(users)
  })

  it('sets current page and total count', () => {
    let newState = usersReducer(state, setCurrentPage(3))
    newState = usersReducer(newState, setTotalUsersCount(42))

    expect(newState.currentPage).toBe(3)
    expect(newState.totalUsersCount).toBe(42)
  })

  it('toggles fetching', () => {
    const newState = usersReducer(state, toggleIsFetching(true))
    expect(newState.isFetching).toBe(true)
  })

  it('adds and removes followingInProgress user id', () => {
    let newState = usersReducer(state, toggleIsFollowingInProgress(true, 0))
    expect(newState.followingInProgress).toEqual([0])

    newState = usersReducer(newState, toggleIsFollowingInProgress(false, 0))
    expect(newState.followingInProgress).toEqual([])
  })
})
