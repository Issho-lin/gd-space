/*
 * @Author: linqibin
 * @Date: 2023-01-13 10:17:35
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 11:21:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect, useMemo, useCallback } from 'react'
import { useApi, useAuth } from '@/hooks'
import MainWithCard from '@/layouts/withCard'
import Title from '@/pages/community/access/overview/title'
import ProjectInfo from './projectInfo'
import ParkFlowLine from './flow'
import ParkAbnormalCutOffBar from './abnormal'
import ParkFinanceStatis from './finance'
import ParkIcomBar from './income'
import TimeShare from './timeShare'
import { WebSocket } from '@/components'

import styles from './index.module.less'
import host from '@/api/host'
import DataStatis from './dataStatis'

const ParkOverview: React.FC = () => {
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchDayStatistics, toLocaleString, projectIds, setDayStatistic } = useParkOverviewApi()

  const { userId } = useAuth()

  const parkInfo = useMemo(() => {
    return [
      {
        key: 'parkingTotal',
        name: '车场总数',
        value: toLocaleString('parkingTotal'),
      },
      {
        key: 'dayFlowTotal',
        name: '车场流量',
        value: toLocaleString('vehicleFlow'),
      },
      {
        key: 'parkingLot',
        name: '剩余车位',
        value: toLocaleString('parkingLot'),
      },
      {
        key: 'parkingRate',
        name: '车位利用率',
        value: toLocaleString('parkingRate'),
      },
    ]
  }, [toLocaleString])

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

  const financeStatis = useMemo(
    () => ({
      payTotal: toLocaleString('payTotal'),
      tempPay: toLocaleString('tempPay'),
      monthCardPay: toLocaleString('monthCardPay'),
    }),
    [toLocaleString],
  )

  return (
    <MainWithCard content={<div className={styles.content} />} className={styles['park-overview']}>
      <div className={styles.top}>
        <DataStatis data={parkInfo} valueSize={18} />
      </div>

      <div className={styles.left}>
        <div className={styles['l-top']}>
          <Title version={4}>项目信息</Title>
          <ProjectInfo version={2} />
        </div>
        <div className={styles['l-bottom']}>
          <Title version={4}>车辆流量趋势</Title>
          <ParkFlowLine />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles['r-top']}>
          <Title version={4}>剩余车位统计</Title>
          <div className={styles.incontent}>
            <div className={styles['pay-static']}>
              <ParkFinanceStatis data={financeStatis} />
              <div className={styles.subtitle}>今日剩余车位（个）</div>
            </div>
            <div className={styles['income-chart']}>
              <ParkIcomBar version={2} />
            </div>
          </div>
        </div>
        <div className={styles['r-bottom']}>
          <div className={styles['r-b-left']}>
            <Title version={4}>剩余车位分时</Title>
            <TimeShare />
          </div>
          <div className={styles['r-b-right']}>
            <Title version={4}>异常开闸</Title>
            <ParkAbnormalCutOffBar version={2} />
          </div>
        </div>
      </div>

      {!!userId && !!projectIds && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </MainWithCard>
  )
}
export default ParkOverview
