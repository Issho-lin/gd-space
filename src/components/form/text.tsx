/*
 * @Author: linqibin
 * @Date: 2023-01-16 15:51:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-12 17:28:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { TdWithCopy } from '@/components'
import cx from 'classnames'
import styles from './text.module.less'

const Text: React.FC<{ value?: string; style?: React.CSSProperties; className?: string }> = ({
  value,
  style,
  className,
}) => {
  if (typeof value !== 'string') {
    return <>{value}</>
  }
  return (
    <div className={cx(styles.ellipsis, className)} style={style}>
      <TdWithCopy>{value}</TdWithCopy>
    </div>
  )
}

export default Text
