/*
 * @Author: linqibin
 * @Date: 2022-01-18 10:01:20
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-20 10:45:32
 * @Description: 表格设备状态
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './device.module.less'

const DeviceStatusSpan: React.FC<{
  status: number
  opt?: { value: number; label: string }[]
}> = ({ status, opt = DeviceStatus }) => {
  const { label } = opt.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.green]: status === 1,
        [styles.yellow]: status === 0,
        [styles.grey]: status === 2,
        [styles.red]: status === 3,
      })}
    >
      {label}
    </span>
  )
}
export default DeviceStatusSpan
