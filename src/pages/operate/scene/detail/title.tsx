/*
 * @Author: linqibin
 * @Date: 2023-04-18 16:57:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:57:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './title.module.less'

interface IP {
  name: string
  desc?: string
  children?: React.ReactNode
}

const Title: React.FC<IP> = ({ children, name, desc }) => {
  return (
    <h3 className={styles.title}>
      <div className={styles.left}>
        {name}
        {desc && <span className={styles.desc}>{desc}</span>}
      </div>
      {children}
    </h3>
  )
}
export default Title
