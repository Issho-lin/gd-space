/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 09:01:23
 * @Description: LED时钟
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useReducer, useEffect } from 'react'
import dayjs from 'dayjs'
import styles from './led.vw.module.less'

const LedClock: React.FC = () => {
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
      <span>{hour}</span>
      <i />
      <span>{min}</span>
      <i />
      <span>{sec}</span>
    </div>
  )
}

export default LedClock
