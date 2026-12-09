import React from 'react'
import { Field, reduxForm } from 'redux-form'

import { Textarea } from '../../common/FormsControls/FormControls'
import { maxLengthCreator, required } from '../../../utils/validators/validators'
import classes from './MyPosts.module.css'

const maxLength10 = maxLengthCreator(10)

/** Форма нового поста. */
const MyPostsForm = (props) => {
  return (
    <form onSubmit={props.handleSubmit} className={classes.news_form}>
      <Field
        name="newPostText"
        component={Textarea}
        placeholder="Write your post here..."
        validate={[required, maxLength10]}
      />
      <button type="submit">New post</button>
    </form>
  )
}

const MyPostsFormReduxForm = reduxForm({ form: 'myPosts' })(MyPostsForm)

export default MyPostsFormReduxForm
