/*
 * @Author: linqibin
 * @Date: 2023-02-03 11:46:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-03 14:37:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './title.vw.module.less'

const Title: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <h3 className={styles.title}>
      <div className={styles.icon} />
      {children}
      {/* <div className={styles.line} /> */}
    </h3>
  )
}
export default Title
