/*
 * @Author: linqibin
 * @Date: 2023-03-01 10:21:32
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-17 17:33:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './alarm.vw.module.less'
import { useMemo } from 'react'
import NoData from '../common/noData'

const RealTimeAlarm: React.FC<{ realAlarmData: any[] }> = ({ realAlarmData }) => {
  const data = useMemo(() => {
    if (realAlarmData.length > 4) {
      return [...realAlarmData, ...realAlarmData]
    }
    return realAlarmData
  }, [realAlarmData])
  return (
    <div className={styles['realtime-alarm']}>
      {data?.length !== 0 && (
        <>
          <div className={styles.header}>
            <span>时间</span>
            <span>告警内容</span>
            <span>处理状态</span>
          </div>
          <div className={styles.content}>
            <ul className={styles.list}>
              {data.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <li key={idx}>
                  <span>{item.alarmTime}</span>
                  <span>{item.alarmData}</span>
                  <span>
                    <i className={cx(styles.status, { [styles.finish]: item.status !== 1 })}>
                      {item.status === 1 ? '待处理' : '已处理'}
                    </i>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {data?.length === 0 && <NoData height={'90%'} />}
    </div>
  )
}
export default RealTimeAlarm
