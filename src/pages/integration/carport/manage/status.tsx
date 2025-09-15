/*
 * @Author: linqibin
 * @Date: 2023-01-12 09:12:28
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-09 17:15:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import { CarportStatusOpt } from './const'
import styles from './status.module.less'

export const CarportStatusSpan: React.FC<{ value?: number }> = ({ value }) => {
  if (typeof value !== 'number') {
    return <>--</>
  }
  const { label } = CarportStatusOpt.find((item) => item.value === value) || {}
  return (
    <span
      className={cx(styles['carport-status'], {
        [styles.green]: value === 0,
        [styles.yellow]: value === 1,
        [styles.grey]: value === 2,
      })}
    >
      {label}
    </span>
  )
}
