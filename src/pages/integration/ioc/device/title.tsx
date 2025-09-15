/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-01 09:52:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './title.vw.module.less'

export const TitleText: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <span className={styles.text}>{children}</span>
}

const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <h3 className={styles.title}>
      <TitleText>{children}</TitleText>
      <span className={styles.triangle} />
    </h3>
  )
}
export default Title
