/*
 * @Author: linqibin
 * @Date: 2023-05-25 17:23:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-25 17:27:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './running.module.less'
import { ActiveStatus } from '@/constans/status'

const RunningStatusTd: React.FC<{
  status: string
  label: string
  opt?: { value: number; label: string }[]
}> = ({ status, label }) => {
  return (
    <span
      className={cx(styles.status, {
        [styles.green]: status === ActiveStatus.ACTIVE,
        [styles.grey]: status === ActiveStatus.INACTIVE,
      })}
    >
      {label}
    </span>
  )
}
export default RunningStatusTd
