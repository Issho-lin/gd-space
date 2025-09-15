/*
 * @Author: linqibin
 * @Date: 2022-12-16 10:16:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-06 16:42:25
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './sub.module.less'

interface IP {
  style?: React.CSSProperties
  paged?: boolean
  showIndicator?: boolean
  children?: React.ReactNode
}

const SubTitle: React.FC<IP> = ({ children, style, paged, showIndicator = true }) => {
  const defaultStyle = paged
    ? {
        marginTop: 30,
      }
    : {}
  return (
    <h3
      className={cx(styles['sub-title'], { [styles.indicator]: showIndicator })}
      style={{ ...defaultStyle, ...style }}
    >
      {children}
    </h3>
  )
}
export default SubTitle
