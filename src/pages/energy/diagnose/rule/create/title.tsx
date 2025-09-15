/*
 * @Author: linqibin
 * @Date: 2023-04-18 16:57:06
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-04 16:09:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './title.module.less'

interface IP {
  name: string
  desc?: string
  required?: boolean
  children?: React.ReactNode
}

const Title: React.FC<IP> = ({ children, name, desc, required }) => {
  return (
    <h3 className={styles.title}>
      <div className={cx(styles.left, { [styles.required]: required })}>
        {name}
        {desc && <span className={styles.desc}>{desc}</span>}
      </div>
      {children}
    </h3>
  )
}
export default Title
