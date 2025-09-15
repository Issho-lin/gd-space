/*
 * @Author: linqibin
 * @Date: 2022-01-05 11:21:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 09:52:04
 * @Description: 支持自定义的主体容器，可用于卡片式分布的页面
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import Main from './main'
import styles from './withCard.module.less'
import { useEffect, useCallback } from 'react'
import cx from 'classnames'
import { theme } from 'antd'

const MainWithCard: React.FC<{
  card?: React.ReactElement
  style?: React.CSSProperties
  contentStyle?: React.CSSProperties
  content?: React.ReactElement
  className?: string
  mainClassName?: string
  noGap?: boolean //头部固定 下部滚动 滚动时头部有阴影
  children?: React.ReactNode
  borderRadius?: number
}> = ({
  card,
  children,
  style,
  content,
  className,
  noGap,
  mainClassName,
  contentStyle,
  borderRadius = 0,
}) => {
  const handleSetShadow = useCallback(() => {
    const el = document.getElementById('main-content')
    const scrTop = el?.scrollTop || 0

    if (el && scrTop === 0) {
      el.style.boxShadow = 'none'
    } else if (el && scrTop !== 0) {
      el.style.boxShadow = 'inset 0 5px 10px -5px rgba(0, 0, 0, 0.1)'
    }
  }, [])

  useEffect(() => {
    if (noGap) window.addEventListener('scroll', handleSetShadow, true)
    return () => {
      if (noGap) window.removeEventListener('scroll', handleSetShadow)
    }
  }, [handleSetShadow, noGap])

  const {
    token: { colorBgLayout },
  } = theme.useToken()

  return (
    <Main
      style={{
        background: colorBgLayout,
        // position: 'absolute',
        // left: 0,
        // top: 0,
        // width: '100%',
        // height: '100%',
        // margin: 0,
        padding: 0,
        // paddingTop: 4,
        borderRadius,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
      className={cx(className, styles['with-card'], noGap ? styles.noGap : '')}
    >
      {card}
      {content ? (
        React.cloneElement(content, { children })
      ) : (
        <div
          id="main-content"
          className={cx(styles.mainContent, mainClassName)}
          style={contentStyle}
        >
          {children}
        </div>
      )}
    </Main>
  )
}
export default MainWithCard
