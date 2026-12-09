import React from 'react'

import Preloader from '../common/Preloader/Preloader'
import MyPostsContainer from './MyPosts/MyPostsContainer'
import ProfileBanner from './ProfileBanner/ProfileBanner'
import ProfileInfo from './ProfileInfo/ProfileInfo'
import classes from './Profile.module.css'

/** Презентационный профиль: баннер, инфо/статус, посты. */
const Profile = (props) => {
  if (!props.profile) {
    return <Preloader />
  }

  return (
    <div className={classes.content}>
      <ProfileBanner />
      <ProfileInfo
        profile={props.profile}
        status={props.status}
        updateStatus={props.updateStatus}
      />
      <MyPostsContainer />
    </div>
  )
}

export default Profile
