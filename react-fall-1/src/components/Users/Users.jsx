import React from 'react'
import { NavLink } from 'react-router-dom'

import Paginator from '../common/Paginator/Paginator'
import s from './Users.module.css'

const Users = (props) => {
  const toggleFollow = (user) => {
    user.followed ? props.unfollow(user.id) : props.follow(user.id)
  }

  return (
    <div className={s.users}>
      <h1 className={s.title}>Users</h1>

      <Paginator
        currentPage={props.currentPage}
        totalItemsCount={props.totalUsersCount}
        pageSize={props.pageSize}
        onPageChanged={props.onPageChanged}
      />

      <div className={s.list}>
        {props.users.map((user) => (
          <div key={user.id} className={s.user_wrap}>
            <div className={s.user_left}>
              <div className={s.user_photo}>
                <NavLink to={'/profile/' + user.id}>
                  <img
                    src={
                      user.photos.small != null
                        ? user.photos.small
                        : 'https://i.pravatar.cc/150?u=' + user.id
                    }
                    alt={user.name}
                  />
                </NavLink>
              </div>
              <button
                disabled={props.followingInProgress.includes(user.id)}
                className={s.user_btn_follow}
                onClick={() => toggleFollow(user)}
              >
                {user.followed ? 'Unfollow' : 'Follow'}
              </button>
            </div>

            <div className={s.user_right}>
              <div className={s.user_right_top}>
                <span className={s.user_name}>{user.name}</span>
                <div className={s.user_location}>
                  <span className={s.user_country}>{'country'}</span>
                  <span className={s.user_city}>{'city'}</span>
                </div>
              </div>
              <div className={s.user_status}>{user.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Users
