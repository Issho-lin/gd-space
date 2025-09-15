/*
 * @Author: linqibin
 * @Date: 2022-02-21 16:22:45
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-14 11:38:32
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './title.module.less'

const Title: React.FC<{ type?: 'sub'; style?: React.CSSProperties, children?: React.ReactNode }> = ({
  children,
  type,
  style,
}) => {
  return (
    <h2 className={type === 'sub' ? styles['sub-title'] : styles.title} style={style}>
      {children}
    </h2>
  )
}

export default Title
