import React from 'react'
import { connect } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { Field, reduxForm } from 'redux-form'

import { loginThunks } from '../../redux/auth-reducer'
import { required } from '../../utils/validators/validators'
import { Input } from '../common/FormsControls/FormControls'
import styles from './Login.module.css'

/**
 * Страница логина.
 * Если уже авторизован — сразу на /profile.
 */
const Login = (props) => {
  const onSubmit = (formData) => {
    // В форме поле называется login, а API ждёт email
    props.loginThunks(formData.login, formData.password, formData.rememberMe)
  }

  if (props.isAuth) {
    return <Navigate to="/profile" replace />
  }

  return (
    <div className={styles.login}>
      <div className={styles.login_card}>
        <h1 className={styles.login_title}>Login</h1>
        <LoginReduxForm onSubmit={onSubmit} />
      </div>
    </div>
  )
}

/** Форма логина на redux-form. */
const LoginForm = (props) => {
  // Общая ошибка формы: либо с сервера (props.error), либо из валидации полей
  const hasFieldErrors = (props.anyTouched || props.submitFailed) && props.invalid
  const formError =
    props.error || (hasFieldErrors && 'Please fill in all required fields correctly')

  return (
    <form className={styles.login_form} onSubmit={props.handleSubmit}>
      <Field
        name="login"
        component={Input}
        placeholder="Login"
        autoComplete="username"
        validate={[required]}
      />
      <Field
        name="password"
        component={Input}
        type="password"
        placeholder="Password"
        autoComplete="current-password"
        validate={[required]}
      />
      <Field name="rememberMe" component={Input} type="checkbox" label="Remember me" />

      {formError && (
        <div className={styles.login_error} role="alert">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="12" y1="7" x2="12" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="17" r="1.3" fill="currentColor" />
          </svg>
          {formError}
        </div>
      )}

      <button type="submit">Login</button>
    </form>
  )
}

const LoginReduxForm = reduxForm({ form: 'login' })(LoginForm)

const mapStateToProps = (state) => ({
  isAuth: state.auth.isAuth,
})

export default connect(mapStateToProps, { loginThunks })(Login)
