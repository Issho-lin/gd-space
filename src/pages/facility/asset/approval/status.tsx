/*
 * @Author: linqibin
 * @Date: 2022-08-15 11:23:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-15 09:54:29
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './status.module.less'

export const AuditStatusTd: React.FC<{
  status: number
  children?: React.ReactNode
}> = ({ status, children }) => {
  return (
    <span
      className={cx(styles['audit-status'], {
        [styles.begin]: status === 0,
        [styles.pending]: status === 1,
        [styles.resolve]: status === 2,
        [styles.reject]: status === 3,
      })}
    >
      {children}
    </span>
  )
}
