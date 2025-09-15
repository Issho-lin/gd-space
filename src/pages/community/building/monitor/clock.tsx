/*
 * @Author: linqibin
 * @Date: 2022-06-07 16:16:41
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-07 16:19:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useReducer } from 'react'
import dayjs from 'dayjs'
import styles from './clock.module.less'

const Clock: React.FC = () => {
  const [clock, updateClock] = useReducer(() => {
    return dayjs().format('HH:mm:ss')
  }, dayjs().format('HH:mm:ss'))

  useEffect(() => {
    let timer = window.setInterval(() => {
      updateClock()
    }, 1000)
    return () => {
      clearInterval(timer)
      timer = 0
    }
  }, [])
  return <div className={styles.clock}>{clock}</div>
}
export default Clock
