import { connect } from 'react-redux'

import { logoutThunks } from '../../redux/auth-reducer'
import Header from './Header'

/**
 * Контейнер шапки.
 * Auth-данные уже поднимает initializeApp в App,
 * здесь только отображение и logout.
 */
const mapStateToProps = (state) => ({
  isAuth: state.auth.isAuth,
  login: state.auth.login,
  userId: state.auth.userId,
  photoUrl: state.auth.photoUrl,
  isFetching: state.auth.isFetching,
})

export default connect(mapStateToProps, { logoutThunks })(Header)
