/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:01:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:17:06
 * @Description: 统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo } from 'react'
import { useApi, useAuth } from '@/hooks'
import PayTypePie from './pay'
import { WebSocket } from '@/components'
import styles from './statis.module.less'
import host from '@/api/host'

const Statis: React.FC = () => {
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchDayStatistics, dayStatistic, setDayStatistic, projectIds } = useParkOverviewApi()

  const { userId } = useAuth()

  const listData = useMemo(() => {
    return [
      {
        label: '车场数量',
        value: dayStatistic?.parkingTotal,
      },
      {
        label: '车辆流量',
        value: dayStatistic?.vehicleFlow,
      },
      {
        label: '剩余车位',
        value: dayStatistic?.parkingLot,
      },
      {
        label: '车位利用率',
        value: dayStatistic?.parkingRate,
      },
    ]
  }, [
    dayStatistic?.parkingLot,
    dayStatistic?.parkingRate,
    dayStatistic?.parkingTotal,
    dayStatistic?.vehicleFlow,
  ])

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      if (!projectIds) {
        return
      }
      if (!projectIds) {
        return
      }
      ws.send(`parkingOverview-${projectIds}`)
    },
    [projectIds],
  )

  const onSocketMessage = useCallback(
    (evt) => {
      try {
        const { type, msg } = evt
        if (type !== 'parkingOverview') {
          return
        }
        const content: any = JSON.parse(msg)
        setDayStatistic(content)
      } catch (err) {}
    },
    [setDayStatistic],
  )

  useEffect(() => {
    fetchDayStatistics()
  }, [fetchDayStatistics])

  return (
    <div className={styles.statis}>
      <div className={styles.top}>
        <div className={styles.data}>
          <div className={styles.name}>今日收入（元）</div>
          <div className={styles.count}>{dayStatistic?.payTotal || 0}</div>
          <ul className={styles.list}>
            <li className={styles.item}>临停 {dayStatistic?.tempPay || 0}</li>
            <li className={styles.item}>月卡 {dayStatistic?.monthCardPay || 0}</li>
          </ul>
        </div>
        <div className={styles.pay}>
          <PayTypePie data={dayStatistic?.payType} />
        </div>
      </div>
      <div className={styles.divider}>
        <div className={styles.line} />
      </div>
      <div className={styles.bottom}>
        {listData.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <div key={index} className={styles.item}>
            <img
              className={styles.icon}
              src={require(`@/assets/img/community/park/icon-${index + 1}.png`)}
              alt=""
            />
            <div className={styles.info}>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.value}>{item.value || 0}</span>
            </div>
          </div>
        ))}
      </div>
      {!!userId && !!projectIds && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </div>
  )
}
export default Statis
