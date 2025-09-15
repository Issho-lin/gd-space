/*
 * @Author: linqibin
 * @Date: 2023-03-01 14:20:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 10:28:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'
import { useEffect, useReducer } from 'react'
import styles from './index.vw.module.less'

const Clock: React.FC = () => {
  const [hour, min, sec] = dayjs().format('HH:mm:ss').split(':')
  const [, update] = useReducer((x) => (x % 2) + 1, 0)

  useEffect(() => {
    let timer = window.setInterval(update, 1000)
    return () => {
      clearInterval(timer)
      timer = 0
    }
  }, [])

  return (
    <div className={styles.clock}>
      {hour}:{min}:{sec}
    </div>
  )
}

export default Clock
