/*
 * @Author: linqibin
 * @Date: 2022-03-21 21:55:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 16:42:06
 * @Description: 智慧车行-停车概览（新版）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useCallback } from 'react'
import { useApi, useAuth } from '@/hooks'
import Main from '@/layouts/main'
import Title from '@/pages/community/access/overview/title'
import ProjectInfo from '@/pages/community/access/overview/projectInfo'
import PayTypePie from './pay'
import ParkFlowLine from './flow'
import ParkAbnormalCutOffBar from './abnormal'
import ParkFinanceStatis from './finance'
import ParkIcomBar from './income'
import { WebSocket } from '@/components'

import styles from './index.module.less'
import host from '@/api/host'
import DataStatis from './dataStatis'
import { useUserResStore } from '@store/user'
// import { useModel } from 'umi'

const ParkOverview: React.FC = () => {
  const projectNum = useUserResStore((state) => state.projectNum)
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchDayStatistics, toLocaleString, dayStatistic, projectIds, setDayStatistic } =
    useParkOverviewApi()

  const { userId } = useAuth()

  const parkInfo = useMemo(() => {
    return [
      {
        key: 'projectNum',
        name: '项目数',
        value: projectNum,
      },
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
  }, [projectNum, toLocaleString])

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
    <Main className={styles['park-overview']}>
      <div className={styles.top}>
        <DataStatis data={parkInfo as any} valueSize={18} />
      </div>

      <div className={styles.left}>
        <div className={styles['l-top']}>
          <Title version={4}>项目信息</Title>
          <ProjectInfo count={projectNum} version={2} />
        </div>
        <div className={styles['l-bottom']}>
          <Title version={4}>车辆流量趋势</Title>
          <ParkFlowLine />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles['r-top']}>
          <Title version={4}>车场收入统计</Title>
          <div className={styles.incontent}>
            <div className={styles['pay-static']}>
              <ParkFinanceStatis data={financeStatis} />
              {/* <div className={styles.subtitle}>今日收入 (元)</div> */}
            </div>
            <div className={styles['income-chart']}>
              <ParkIcomBar version={2} />
            </div>
          </div>
        </div>
        <div className={styles['r-bottom']}>
          <div className={styles['r-b-left']}>
            <Title version={4}>支付渠道</Title>
            <PayTypePie data={dayStatistic?.payType} />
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
    </Main>
  )
}
export default ParkOverview
