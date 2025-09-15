/*
 * @Author: linqibin
 * @Date: 2022-04-28 16:25:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-28 16:29:09
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './title.module.less'

const Title: React.FC<{
  style?: React.CSSProperties
  children?: React.ReactNode
}> = ({ children, style }) => {
  return (
    <h3 style={style} className={styles.title}>
      {children}
    </h3>
  )
}
export default Title
