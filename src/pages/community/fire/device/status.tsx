/*
 * @Author: linqibin
 * @Date: 2022-12-22 09:34:54
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 10:02:48
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { DeviceStatus } from './const'
import cx from 'classnames'
import styles from './status.module.less'
import { Icon } from '@/components'

export const DeviceStatusSpan: React.FC<{
  status: number
}> = ({ status }) => {
  if (!status) {
    return <>--</>
  }
  const { label } = DeviceStatus.find((item) => item.value === status) || {}
  return (
    <span
      className={cx(styles.status, {
        [styles.online]: status === 1,
        [styles.offline]: status === 2,
        [styles.fault]: status === 3,
        [styles.loss]: status === 4,
      })}
    >
      {label}
    </span>
  )
}

export const HandleStatusSpan: React.FC<{ status: string }> = ({ status }) => {
  if (!status) {
    return <>--</>
  }
  return (
    <span className={cx(styles['handle-status'], { [styles.resolved]: status === '已处理' })}>
      {status === '已处理' && <Icon name="ok" color="#C5C5C5" />}
      {status}
    </span>
  )
}
