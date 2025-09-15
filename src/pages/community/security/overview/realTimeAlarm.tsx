/*
 * @Author: liuyue
 * @Date:  2022-03-30 15:00:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-15 17:17:06
 * @Description: 智慧安防-实时报警
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Empty, Icon, TdWithCopy } from '@/components'
import cx from 'classnames'
import { useCallback, useMemo } from 'react'
import styles from './realTimeAlarm.module.less'
import { useNavigate } from 'react-router-dom'
// import { history } from 'umi'

const RealTimeAlarm: React.FC<{
  data: any
}> = ({ data }) => {
  const navigate = useNavigate()

  const gotoEvent = useCallback(
    (eventType) => {
      navigate(`/community/security-event?eventType=${eventType}`)
    },
    [navigate],
  )

  const alarmData = useMemo(() => {
    const arr: any[] = []
    //10-100 每条0.5

    if (data.length <= 5 && data.length !== 0) {
      const copyNum = Math.ceil(10 / data.length)
      for (let i = 0; i < copyNum; i++) {
        arr.push(...data)
      }

      return arr
    } else if (data.length > 50 && data.length !== 0) {
      return [...data.slice(0, 50), ...data.slice(0, 50)]
    } else {
      return [...data, ...data]
    }
  }, [data])

  const speed = useMemo(() => {
    return 1 * alarmData.length
  }, [alarmData])

  if (!data.length) {
    return <Empty />
  }
  return (
    <div className={cx(styles['record-container'])}>
      <ul
        className={styles['record-list']}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {alarmData.map((item, index) => (
          <li
            className={styles.item}
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            onClick={() => gotoEvent(item.eventType)}
          >
            <div className={styles.left}>
              <div className={styles.icon}>
                <Icon name="alarms" color="#f3aa23" />
              </div>
              <div>【{item.eventTypeName || '--'}】</div>
              <div>
                <TdWithCopy padding={0}>{item.deviceName || '--'}</TdWithCopy>
              </div>
            </div>
            <div className={styles.time}>{item.eventTime}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default RealTimeAlarm
