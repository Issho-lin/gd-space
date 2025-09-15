/*
 * @Author: liuyue
 * @Date:   2022-05-10 15:52:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:00:11
 * @Description: 实时报警
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Empty, TdWithCopy } from '@/components'
import { useCallback, useMemo } from 'react'
import styles from './realTimeAlarm.module.less'
import { useNavigate } from 'react-router-dom'
// import { history } from 'umi'

const RealTimeAlarm: React.FC<{
  timeAlarmdata: any
}> = ({ timeAlarmdata }) => {
  const navigate = useNavigate()
  const gotoEvent = useCallback((systemProjectId) => {
    navigate(`/community/building-error-log?systemProjectId=${systemProjectId}`)
  }, [navigate])

  const alarmData = useMemo(() => {
    const arr: any[] = []
    //10-100 每条0.6
    if (timeAlarmdata.length <= 5 && timeAlarmdata.length !== 0) {
      const copyNum = Math.ceil(10 / timeAlarmdata.length)
      for (let i = 0; i < copyNum; i++) {
        arr.push(...timeAlarmdata)
      }

      return arr
    } else if (timeAlarmdata.length > 50 && timeAlarmdata.length !== 0) {
      return [...timeAlarmdata.slice(0, 50), ...timeAlarmdata.slice(0, 50)]
    } else {
      return [...timeAlarmdata, ...timeAlarmdata]
    }
  }, [timeAlarmdata])

  const speed = useMemo(() => {
    return 0.6 * alarmData.length
  }, [alarmData])

  if (!timeAlarmdata.length) {
    return <Empty />
  }

  return (
    <div className={styles['record-container']}>
      <div className={styles['record-header']}>
        <div>项目名称</div>
        <div>告警内容</div>
        <div>数据值</div>
        <div>告警时间</div>
      </div>
      <div className={styles['record-content']}>
        <ul
          className={styles['record-list']}
          style={{
            animationDuration: `${speed}s`,
          }}
        >
          {alarmData.map((item: any, index: any) => (
            <li
              className={styles.item}
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              onClick={() => gotoEvent(item.systemProjectId)}
            >
              <div>
                <TdWithCopy style={{ fontSize: '12px' }} padding={10}>
                  {item.systemProjectName}
                </TdWithCopy>
              </div>
              <div>
                <TdWithCopy style={{ fontSize: '12px' }} padding={10}>
                  {item.alarmText}
                </TdWithCopy>
              </div>
              <div>
                <TdWithCopy style={{ fontSize: '12px' }} padding={10}>
                  {item.alarmData}
                  {item.unit}
                </TdWithCopy>
              </div>
              <div>
                <TdWithCopy style={{ fontSize: '12px' }} padding={10}>
                  {item.alarmDate}
                </TdWithCopy>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
export default RealTimeAlarm
