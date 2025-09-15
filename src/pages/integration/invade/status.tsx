/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:12:28
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-27 15:56:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import cx from 'classnames'
import { HandleStatusOpt } from './const'
import styles from './status.module.less'

export const HandleStatus: React.FC<{
  value?: number
  opt?: { value: number; label: string }[]
}> = ({ value, opt = HandleStatusOpt }) => {
  if (!value) {
    return <>--</>
  }
  return (
    <span className={cx(styles['handle-status'], { [styles.resolved]: value === 2 })}>
      {value === 2 && <Icon name="ok" color="#C5C5C5" />}
      {opt.find((item) => item.value === value)?.label}
    </span>
  )
}
