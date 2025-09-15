/*
 * @Author: linqibin
 * @Date: 2024-01-18 09:33:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 09:46:23
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import cx from 'classnames'
import styles from './main.module.less'

interface IP {
  children?: React.ReactNode
  style?: React.CSSProperties
  className?: string
}

const Main: React.FC<IP> = ({ children, style, className }) => {
  return <div className={cx(styles.main, className)} style={style}>{children}</div>
}
export default Main
