/*
 * @Author: kongchao
 * @Date: 2022-04-19 08:58:47
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-26 15:14:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { eventStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './device.module.less'

const EventStatusSpan: React.FC<{
  status: number
}> = ({ status }) => {
  const { label } = eventStatus.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.grey]: status === 1,
        [styles.yellow]: status === 0,
        [styles.green]: status === 2,
      })}
    >
      {label}
    </span>
  )
}
export default EventStatusSpan
