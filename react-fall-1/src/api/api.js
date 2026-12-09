import axios from 'axios'

/**
 * Базовый URL API.
 * По умолчанию — локальный backend.
 * Для настоящего samuraijs:
 * VITE_API_BASE_URL=https://social-network.samuraijs.com/api/1.0/
 */
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4300/api/1.0/'

/** Авторизованный axios-клиент: cookie + API-KEY. */
export const instance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'API-KEY': 'c1b71fa9-7b01-45c1-8e0e-5625682cd872',
  },
})

/**
 * Публичный клиент без cookies.
 * Иногда сервер отвечает 500 на запросы с испорченной cookie сессии,
 * а без cookies отдаёт 200.
 */
export const publicInstance = axios.create({
  baseURL,
})

// ===================== Users API =====================
export const usersAPI = {
  /** Список пользователей с пагинацией. */
  getUsers(currentPage = 1, pageSize = 10) {
    const url = `users?page=${currentPage}&count=${pageSize}`

    // С cookies сервер присылает настоящий followed для залогиненного пользователя
    return instance
      .get(url)
      .catch(() => publicInstance.get(url))
      .then((response) => response.data)
  },

  /** Проверить, подписан ли текущий пользователь на userId. */
  isFollowed(userId) {
    return instance.get(`follow/${userId}`).then((response) => response.data)
  },

  follow(userId) {
    return instance.post(`follow/${userId}`).then((response) => response.data)
  },

  unfollow(userId) {
    return instance.delete(`follow/${userId}`).then((response) => response.data)
  },
}

// ===================== Profile API =====================
export const profileAPI = {
  getProfile(userId) {
    return publicInstance.get(`profile/${userId}`).then((response) => response.data)
  },

  getStatus(userId) {
    return publicInstance.get(`profile/status/${userId}`).then((response) => response.data)
  },

  /** Обновление статуса требует авторизации. */
  updateStatus(status) {
    return instance.put(`profile/status`, { status }).then((response) => response.data)
  },
}

// ===================== Auth API =====================
export const authAPI = {
  /** Текущая сессия. */
  me() {
    return instance.get('auth/me').then((response) => response.data)
  },

  login(email, password, rememberMe = false) {
    return instance
      .post('auth/login', { email, password, rememberMe })
      .then((response) => response.data)
  },

  logout() {
    return instance.delete('auth/login').then((response) => response.data)
  },
}
