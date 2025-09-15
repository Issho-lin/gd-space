/*
 * @Author: linqibin
 * @Date: 2024-02-04 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 10:36:20
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Spin } from 'antd'
import styles from './index.module.less'
import { useEffect, useRef, useState } from 'react'

const Loading: React.FC<{ show?: boolean; backgroundColor?: string }> = ({ show, backgroundColor }) => {
  const [loading, setLoading] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = 0
    }
    if (show) {
      setLoading(true)
    } else {
      timer.current = window.setTimeout(() => {
        setLoading(false)
      }, 200)
    }
  }, [show])

  if (!loading) {
    return null
  }
  return (
    <div className={styles.loading_box} style={{ backgroundColor }}>
      <Spin size="default" />
    </div>
  )
}
export default Loading
