import React from 'react'
import { connect } from 'react-redux'
import { Navigate, Route, Routes } from 'react-router-dom'
import { compose } from 'redux'

import './index.css'
import HeaderContainer from './components/Header/HeaderContainer'
import SidebarContainer from './components/Sidebar/SidebarContainer'
import Preloader from './components/common/Preloader/Preloader'
import { withRouter } from './hoc/withRouter'
import { initializeApp } from './redux/app-reducer'
import withSuspense from './hoc/withSuspense'


const DialogsContainer = withSuspense(
  React.lazy(() => import('./components/Dialogs/DialogsContainer')),
)
const ProfileContainer = withSuspense(
  React.lazy(() => import('./components/Profile/ProfileContainer')),
)
const UsersContainer = withSuspense(
  React.lazy(() => import('./components/Users/UsersContainer')),
)
const News = withSuspense(React.lazy(() => import('./components/News/News')))
const Music = withSuspense(React.lazy(() => import('./components/Music/Music')))
const Settings = withSuspense(React.lazy(() => import('./components/Settings/Settings')))
const Login = withSuspense(React.lazy(() => import('./components/Login/Login')))

/**
 * Корневой компонент приложения.
 * До завершения initializeApp показываем Preloader,
 * чтобы withAuthRedirect не редиректил раньше ответа auth/me.
 */
class App extends React.Component {
  componentDidMount() {
    this.props.initializeApp()
  }

  render() {
    if (!this.props.initialized) {
      return <Preloader />
    }

    return (
      <div className="app-wrapper">
        <HeaderContainer />
        <div className="container">
          <div className="content_wrapper">
            <SidebarContainer />
            <Routes>
              <Route path="/" element={<Navigate to="/profile" replace />} />
              <Route path="/dialogs/*" element={<DialogsContainer />} />
              <Route path="/profile/:userId?" element={<ProfileContainer />} />
              <Route path="/news" element={<News />} />
              <Route path="/music" element={<Music />} />
              <Route path="/users" element={<UsersContainer />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({
  initialized: state.app.initialized,
})

export default compose(
  withRouter,
  connect(mapStateToProps, { initializeApp }),
)(App)
