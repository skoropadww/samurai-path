import React from 'react'
import { connect } from 'react-redux'
import { compose } from 'redux'

import { withAuthRedirect } from '../../hoc/withAuthRedirect'
import { withRouter } from '../../hoc/withRouter'
import {
  getStatusThunks,
  getUserProfileThunks,
  updateStatusThunks,
} from '../../redux/profile-reducer'
import Profile from './Profile'

/**
 * Контейнер профиля.
 * Берёт userId из URL или, если его нет, из auth.userId текущего пользователя.
 */
class ProfileContainer extends React.Component {
  componentDidMount() {
    let userId = this.props.match.params.userId

    // /profile без :userId → свой профиль
    if (!userId) {
      userId = this.props.loginedUserId

      // На всякий случай: если auth ещё пустой — уводим на логин
      if (!userId) {
        this.props.navigate('/login')
        return
      }
    }

    this.props.getUserProfileThunks(userId)
    this.props.getStatusThunks(userId)
  }

  render() {
    return (
      <Profile
        {...this.props}
        status={this.props.status}
        updateStatus={this.props.updateStatusThunks}
      />
    )
  }
}

const mapStateToProps = (state) => ({
  profile: state.profilePage.profile,
  status: state.profilePage.status,
  loginedUserId: state.auth.userId,
  isAuth: state.auth.isAuth,
})

export default compose(
  connect(mapStateToProps, {
    getUserProfileThunks,
    getStatusThunks,
    updateStatusThunks,
  }),
  withRouter,
  withAuthRedirect,
)(ProfileContainer)
