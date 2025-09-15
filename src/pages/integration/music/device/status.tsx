/*
 * @Author: linqibin
 * @Date: 2023-02-08 16:35:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:04:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import cx from 'classnames'
import styles from './status.module.less'

const DeviceStatusSpan: React.FC<{
  status: number
  options: { value: number; label: string }[]
}> = ({ status, options }) => {
  const option = options
  const { label } = option.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.yellow]: status === 0,
        [styles.green]: status === 1,
        [styles.grey]: status === 2,
        [styles.red]: status === 3,
      })}
    >
      {label}
    </span>
  )
}
export default DeviceStatusSpan
