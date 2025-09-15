/*
 * @Author: linqibin
 * @Date: 2023-05-18 15:46:55
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-19 11:14:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React from 'react'
import { useEffect, useCallback } from 'react'
import cx from 'classnames'
import styles from './withTop.module.less'

const LayoutWithTop: React.FC<{
  top?: React.ReactElement
  style?: React.CSSProperties
  content?: React.ReactElement
  className?: string
  mainClassName?: string
  noGap?: boolean //头部固定 下部滚动 滚动时头部有阴影
  children?: React.ReactNode
}> = ({ top, children, content, noGap = true, mainClassName }) => {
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

  return (
    <div className={cx(styles['layout-with-top'], { [styles.noGap]: noGap })}>
      <div className={styles.top}>{top}</div>
      {content ? (
        React.cloneElement(content, { children })
      ) : (
        <div id="main-content" className={cx(styles.mainContent, mainClassName)}>
          {children}
        </div>
      )}
    </div>
  )
}
export default LayoutWithTop
