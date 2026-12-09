/**
 * Селекторы для usersPage.
 * Вынесены отдельно, чтобы контейнер не знал структуру state
 * и чтобы позже легко заменить на createSelector (reselect).
 */

export const getUsers = (state) => state.usersPage.users

export const getPageSize = (state) => state.usersPage.pageSize

export const getTotalUsersCount = (state) => state.usersPage.totalUsersCount

export const getCurrentPage = (state) => state.usersPage.currentPage

export const getIsFetching = (state) => state.usersPage.isFetching

export const getFollowingInProgress = (state) => state.usersPage.followingInProgress
