/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:12:28
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-02 17:32:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import cx from 'classnames'
import styles from './status.module.less'

export const HandleStatus: React.FC<{
  value?: number
  opt?: { value: number; label: string }[]
}> = ({ value, opt }) => {
  if (!value && value !== 0) {
    return <>--</>
  }
  return (
    <span className={cx(styles['handle-status'], { [styles.resolved]: value === 1 })}>
      {value === 1 && <Icon name="ok" color="#C5C5C5" />}
      {opt?.find((item) => item.value === value)?.label}
    </span>
  )
}
