/*
 * @Author: linqibin
 * @Date: 2022-01-21 11:19:31
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-02 10:43:08
 * @Description: 小标题
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './title.module.less'

export const ModuleTitle: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <h3 className={styles['module-title']}>{children}</h3>
}

const Title: React.FC<{
  text: React.ReactNode
  children?: React.ReactNode
}> = ({ children, text }) => {
  return (
    <h3 className={styles.title}>
      <span className={styles.text}>{text}</span>
      {children}
    </h3>
  )
}
export default Title
