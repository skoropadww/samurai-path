import React from 'react'

import DialogItem from './DialogItem/DialogItem'
import DialogsFormReduxForm from './DialogsForm'
import Message from './Message/Message'
import classes from './Dialogs.module.css'

/**
 * Презентационный компонент диалогов.
 * Авторизацию уже проверяет withAuthRedirect в контейнере.
 */
const Dialogs = (props) => {
  const addMessage = (formData, dispatch, formProps) => {
    if (!formData.message?.trim()) return
    props.addMessage(formData.message)
    formProps.reset()
  }

  const dialogsElements = props.dialogsPage.dialogsData.map((dialog) => (
    <DialogItem
      key={dialog.id}
      name={dialog.name}
      id={dialog.id}
      avatar={dialog.avatar}
    />
  ))

  const messagesElements = props.dialogsPage.messagesData.map((message) => (
    <Message key={message.id} message={message.message} />
  ))

  return (
    <div className={classes.dialogs}>
      <div className={classes.dialog}>{dialogsElements}</div>
      <div className={classes.messages}>
        {messagesElements}
        <DialogsFormReduxForm onSubmit={addMessage} />
      </div>
    </div>
  )
}

export default Dialogs
