/*
 * @Author: linqibin
 * @Date: 2022-01-21 11:19:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 10:58:01
 * @Description: 小标题
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './title.module.less'

export const ModuleTitle: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <h3 className={styles['module-title']}>{children}</h3>
}

const Title: React.FC<{
  subtitle?: string
  version?: number
  children?: React.ReactNode
  style?: React.CSSProperties
}> = ({ children, subtitle, version, style }) => {
  return (
    <h3 className={cx(styles.title, styles[`version-${version}`])} style={style}>
      <span className={styles.name}>{children}</span>
      <span className={styles.subtitle}>{subtitle}</span>
    </h3>
  )
}
export default Title
