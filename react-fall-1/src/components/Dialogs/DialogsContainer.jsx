import { connect } from 'react-redux'
import { compose } from 'redux'

import { withAuthRedirect } from '../../hoc/withAuthRedirect'
import { sendMessageActionCreator } from '../../redux/dialogs-reducer'
import Dialogs from './Dialogs'

/** Данные страницы диалогов. */
const mapStateToProps = (state) => ({
  dialogsPage: state.dialogsPage,
})

/** Колбэк добавления сообщения из формы. */
const mapDispatchToProps = (dispatch) => ({
  addMessage: (newMessageText) => {
    dispatch(sendMessageActionCreator(newMessageText))
  },
})

export default compose(
  connect(mapStateToProps, mapDispatchToProps),
  withAuthRedirect,
)(Dialogs)
