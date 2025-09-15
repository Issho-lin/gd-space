/*
 * @Author: linqibin
 * @Date: 2022-03-02 09:42:09
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-09 17:53:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { ValidStatus } from '@/assets/define/const'
import cx from 'classnames'
import styles from './device.module.less'

const ValidStatusSpan: React.FC<{
  status: number
  options?: { value: number; label: string }[]
}> = ({ status, options }) => {
  const option = options || ValidStatus
  const { label } = option.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.grey]: status === 0 || status === 5,
        [styles.green]: status === 1,
        [styles.blue]: status === 2,
        [styles.yellow]: status === 3,
        [styles.red]: status === 4,
      })}
    >
      {label}
    </span>
  )
}
export default ValidStatusSpan
