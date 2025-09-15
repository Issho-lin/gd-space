/*
 * @Author: linqibin
 * @Date: 2022-01-18 10:01:20
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-22 15:40:24
 * @Description: 表格设备状态
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { RunStatusOpt } from './const'
import cx from 'classnames'
import styles from './status.module.less'

const RunStatusSpan: React.FC<{
  status: number
  opt?: { value: number; label: string }[]
}> = ({ status, opt = RunStatusOpt }) => {
  const { label } = opt.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.green]: status === 2,
        [styles.red]: status === 1,
      })}
    >
      {label}
    </span>
  )
}
export default RunStatusSpan
