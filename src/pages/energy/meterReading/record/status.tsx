/*
 * @Author: linqibin
 * @Date: 2024-08-29 09:48:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 10:03:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './status.module.less'
import { TASK_STATUS_MAP } from './const'

const StatusSpan: React.FC<{
  value: number
}> = ({ value }) => {
  return (
    <span
      className={cx(styles.status, {
        [styles.start]: value === 0,
        [styles.processing]: value === 1,
        [styles.done]: value === 2,
        [styles.expired]: value === 3,
        [styles.overdue]: value === 4,
      })}
    >
      {TASK_STATUS_MAP.get(value)}
    </span>
  )
}
export default StatusSpan
