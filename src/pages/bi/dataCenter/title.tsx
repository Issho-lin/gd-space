/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 15:16:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './title.vw.module.less'

const Title: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <div className={styles.title}>{children}</div>
}

export default Title
