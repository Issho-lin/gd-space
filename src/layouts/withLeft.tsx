/*
 * @Author: linqibin
 * @Date: 2023-05-09 16:54:45
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-09 16:58:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './withLeft.module.less'

interface IP {
  left?: React.ReactNode
  children?: React.ReactNode
}

const LayoutWithLeft: React.FC<IP> = ({ left, children }) => {
  return (
    <div className={styles['layout-with-left']}>
      <div className={styles.left}>{left}</div>
      <div className={styles.main}>{children}</div>
    </div>
  )
}
export default LayoutWithLeft
