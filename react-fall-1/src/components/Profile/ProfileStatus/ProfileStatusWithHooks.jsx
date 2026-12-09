import React, { useEffect, useState } from 'react'

import classes from './ProfileStatus.module.css'

/**
 * Статус профиля на хуках.
 * Локальный state нужен для режима редактирования,
 * а props.status — источник правды с сервера.
 */
const ProfileStatusWithHooks = (props) => {
  const [editMode, setEditMode] = useState(false)
  const [status, setStatus] = useState(props.status)

  // Синхронизируем локальный статус, когда пришёл новый с сервера/store
  useEffect(() => {
    setStatus(props.status)
  }, [props.status])

  const activateEditMode = () => {
    setEditMode(true)
  }

  const deactivateEditMode = () => {
    setEditMode(false)
    props.updateStatus(status)
  }

  const onStatusChange = (e) => {
    setStatus(e.target.value)
  }

  return (
    <div className={classes.status}>
      {!editMode ? (
        <div className={classes.statusText}>
          <span onDoubleClick={activateEditMode}>{props.status || 'No status'}</span>
        </div>
      ) : (
        <div className={classes.statusInput}>
          <input
            type="text"
            value={status}
            onChange={onStatusChange}
            autoFocus
            onBlur={deactivateEditMode}
          />
        </div>
      )}
    </div>
  )
}

export default ProfileStatusWithHooks
