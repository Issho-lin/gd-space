/*
 * @Author: linqibin
 * @Date: 2021-12-23 15:55:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-21 14:34:55
 * @Description: bi大屏布局
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import styles from './bi.module.less'

const BiLayout: React.FC<{
  children?: React.ReactNode
}> = ({ children }) => {

  return (
    <div
      className={styles['bi-layout']}
    >
      {children}
    </div>
  )
}
export default BiLayout
