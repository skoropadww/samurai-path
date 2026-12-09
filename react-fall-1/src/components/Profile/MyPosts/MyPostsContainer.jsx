import { connect } from 'react-redux'

import { addPostActionCreator } from '../../../redux/profile-reducer'
import MyPosts from './MyPosts'

/** Контейнер постов: postsData из store + addPost. */
const mapStateToProps = (state) => ({
  postsData: state.profilePage.postsData,
})

const mapDispatchToProps = (dispatch) => ({
  addPost: (newPostText) => {
    dispatch(addPostActionCreator(newPostText))
  },
})

const MyPostsContainer = connect(mapStateToProps, mapDispatchToProps)(MyPosts)

export default MyPostsContainer
