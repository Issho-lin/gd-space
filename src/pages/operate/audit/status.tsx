/*
 * @Author: linqibin
 * @Date: 2022-08-15 11:23:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:08:15
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './status.module.less'

const AuditStatusSpan: React.FC<{
  status: number
  label: string
}> = ({ status, label }) => {
  return (
    <span
      className={cx(styles.status, {
        [styles.pending]: status === 0,
        [styles.resolve]: status === 1,
        [styles.reject]: status === 2,
      })}
    >
      {label}
    </span>
  )
}
export default AuditStatusSpan
