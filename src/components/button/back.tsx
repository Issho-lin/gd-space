/*
 * @Author: linqibin
 * @Date: 2022-04-06 08:47:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 09:19:49
 * @Description: 返回上一页按钮
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components'
import styles from './back.module.less'
import React from 'react'

const BackToPrev: React.FC<{
  onBack?: () => void
  children?: React.ReactNode
  style?: React.CSSProperties
}> = ({ children, onBack, style }) => {
  const navigate = useNavigate()
  return (
    <h3 className={styles.title} style={style}>
      <span
        className={styles.icon}
        onClick={() => {
          if (onBack) {
            onBack()
          } else {
            navigate(-1)
          }
        }}
      >
        <Icon name="back" color="#F46143" />
      </span>
      {children}
    </h3>
  )
}

export default BackToPrev
