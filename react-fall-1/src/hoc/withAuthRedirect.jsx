import React from 'react'
import { connect } from 'react-redux'
import { Navigate } from 'react-router-dom'

/** Достаём флаг авторизации для редиректа. */
const mapStateToPropsForRedirect = (state) => ({
  isAuth: state.auth.isAuth,
})

/**
 * HOC: если пользователь не авторизован — отправляем на /login.
 * Используется для Profile / Dialogs / Users.
 */
export const withAuthRedirect = (Component) => {
  class RedirectComponent extends React.Component {
    render() {
      if (!this.props.isAuth) {
        return <Navigate to="/login" replace />
      }

      return <Component {...this.props} />
    }
  }

  return connect(mapStateToPropsForRedirect)(RedirectComponent)
}
