/*
 * @Author: linqibin
 * @Date: 2024-03-15 09:52:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-15 09:53:41
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './title.module.less'

const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <h3 className={styles.title}>{children}</h3>
}
export default Title
