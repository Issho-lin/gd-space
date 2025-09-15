/*
 * @Author: linqibin
 * @Date: 2022-08-15 11:23:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-27 15:51:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './status.module.less'
import React from 'react'

export const AuditStatusTd: React.FC<{
  status: number
  children?: React.ReactNode
}> = ({ status, children }) => {
  return (
    <span
      className={cx(styles['audit-status'], {
        [styles.pending]: status === 1,
        [styles.resolve]: status === 2,
        [styles.reject]: status === 3,
      })}
    >
      {children}
    </span>
  )
}

export const DevStatusTd: React.FC<{
  status: number
  children?: React.ReactNode
}> = ({ status, children }) => {
  return (
    <span
      className={cx(styles['sub-dev-status'], {
        [styles.green]: status === 1,
        [styles.yellow]: status === 0,
        [styles.grey]: status === 2,
      })}
    >
      {children}
    </span>
  )
}

export const RunStatusTd: React.FC<{
  status: number
  children?: React.ReactNode
}> = ({ status, children }) => {
  return (
    <span
      className={cx(styles['run-status'], {
        [styles.green]: status === 1,
        [styles.grey]: status === 0,
      })}
    >
      {children}
    </span>
  )
}
