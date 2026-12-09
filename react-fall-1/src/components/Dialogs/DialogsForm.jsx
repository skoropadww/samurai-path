import React from 'react'
import { Field, reduxForm } from 'redux-form'

import { Textarea } from '../common/FormsControls/FormControls'
import { maxLengthCreator, required } from '../../utils/validators/validators'
import classes from './Dialogs.module.css'

const maxLength100 = maxLengthCreator(100)

/** Форма отправки сообщения в диалогах. */
const DialogsForm = (props) => {
  return (
    <form className={classes.messages_form} onSubmit={props.handleSubmit}>
      <Field
        name="message"
        component={Textarea}
        placeholder="Write your message here..."
        validate={[required, maxLength100]}
      />
      <button type="submit">Send</button>
    </form>
  )
}

const DialogsFormReduxForm = reduxForm({ form: 'dialogs' })(DialogsForm)

export default DialogsFormReduxForm
