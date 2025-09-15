/*
 * @Author: linqibin
 * @Date: 2022-03-18 08:37:51
 * @LastEditors: liuyue
 * @LastEditTime: 2025-02-14 14:24:55
 * @Description: 门禁概览（新版）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useCallback, useRef, useState } from 'react'
import Main from '@/layouts/main'
import Title from './title'
import FlowStatis from './flowStatis'
import FlowPortrait from './flowPortrait'
import DataStatis from './dataStatis'
import StatisCard from './statisCard'
import OpenStatis from './openStatis'
import OpenType from './openType'
import OpenRecord from './openRecord'
import ProjectInfo from './projectInfo'
import { useApi, useAuth, useResize } from '@/hooks'
// import { useModel } from 'umi'
import { WebSocket } from '@/components'
import host from '@/api/host'
import styles from './index.module.less'
import type { DayOpenRecordType } from '@/api/community/access/overview'
import { useUserResStore } from '@store/user'
import { useStyleStore } from '@store/style'
import icon1 from '@/assets/img/overview/icon-4.png'
import icon2 from '@/assets/img/overview/icon-5.png'

const AccessOverview: React.FC = () => {
  const { useAccessOverviewApi } = useApi('AccessOverview')
  const {
    fetchDayStatistics,
    fetchChartData,
    peopleFlow,
    dayFlow,
    toLocaleString,
    openModeFlow,
    // openSuccessRate,
    openRecord,
    projectIds,
    // setDayStatis,
    setOpenRecord,
    fetchAccessFlow,
    accessFlow,
  } = useAccessOverviewApi()

  const { userId } = useAuth()

  // const { projectNum } = useModel('useOrgRes')
  const projectNum = useUserResStore((state) => state.projectNum)

  const [size] = useResize()

  const tempRecord = useRef<any>([])

  const [recordHover, setRecordHover] = useState(false)

  const [accessType, setAccessType] = useState(0)

  const theme = useStyleStore((state) => state.theme)

  // const flowStatis = useMemo(() => {
  //   return [weekFlow, monthFlow, quarterFlow]
  // }, [monthFlow, quarterFlow, weekFlow])

  const statisData = useMemo(() => {
    return [
      {
        key: 'peopleTotal',
        name: '门禁使用次数',
        value: toLocaleString('dayFlowTotal'),
        color: theme === 'dark' ? '#2C63F6' : '#EA5532',
      },
      {
        key: 'tempTotal',
        name: '到访人数',
        value: toLocaleString('tempTotal'),
        color: theme === 'dark' ? '#2C63F6' : '#EA5532',
      },
      {
        key: 'visitorTotal',
        name: '访客总数',
        value: toLocaleString('visitorTotal'),
        color: theme === 'dark' ? '#2C63F6' : '#EA5532',
      },
    ]
  }, [theme, toLocaleString])

  const accessInfo = useMemo(() => {
    return [
      {
        key: 'deviceTotal',
        name: '门禁总数',
        value: toLocaleString('deviceTotal'),
        color: '#2C63F6',
      },
      {
        key: 'dayFlowTotal',
        name: '今日总流量',
        value: toLocaleString('dayFlowTotal'),
        color: '#2C63F6',
      },
    ]
  }, [toLocaleString])

  const onSocketMessage = useCallback(
    (evt) => {
      try {
        const { type, msg } = evt
        console.log(type, msg)

        if (type !== 'accessOverview') {
          return
        }
        const content: DayOpenRecordType = JSON.parse(msg)
        tempRecord.current = [content, ...tempRecord.current]
        if (!recordHover) {
          setOpenRecord((record) => {
            const tmp = [...tempRecord.current]
            tempRecord.current = []
            return [...tmp, ...record]
          })
        }
        // setDayStatis((tmp) => ({
        //   ...tmp,
        //   dayFlowTotal: tmp.dayFlowTotal + 1,
        // }))
        console.log('=====')

        fetchDayStatistics(false)
        fetchChartData()
        fetchAccessFlow({
          type: accessType,
        })
      } catch (err) {
        console.log(err)
      }
    },
    [accessType, fetchAccessFlow, fetchChartData, fetchDayStatistics, recordHover, setOpenRecord],
  )

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      ws.send(`accessOverview-${projectIds}`)
    },
    [projectIds],
  )

  useEffect(() => {
    fetchChartData()
  }, [fetchChartData])

  useEffect(() => {
    fetchDayStatistics()
  }, [fetchDayStatistics])

  useEffect(() => {
    fetchAccessFlow({
      type: accessType,
    })
  }, [accessType, fetchAccessFlow])

  return (
    <Main className={styles['access-over-view']}>
      <div className={styles.top}>
        <div className={styles['t-left']}>
          <div className={styles['project-info']}>
            <Title version={2} subtitle={`项目数：${projectNum}`}>
              项目信息
            </Title>
            <ProjectInfo count={projectNum} version={2} />
          </div>
          <div className={styles['access-info']}>
            <Title version={2}>门禁信息</Title>
            <DataStatis
              data={accessInfo}
              style={{ paddingLeft: 34, paddingRight: size <= 1280 ? 20 : 100 }}
              iconArr={[icon1, icon2]}
            />
          </div>
        </div>
        <div className={styles['t-center']}>
          <div className={styles['open-statis']}>
            <Title version={2}>今日门禁使用统计</Title>
            <StatisCard data={statisData} />
          </div>
          <OpenStatis data={dayFlow} />
        </div>
        <div className={styles['t-right']}>
          <div className={styles['opoen-record']}>
            <Title version={2}>开门实时记录</Title>
            <OpenRecord data={openRecord} version={2} onHover={setRecordHover} />
          </div>
          <div className={styles['open-type']}>
            <Title version={2}>开门方式统计</Title>
            <OpenType data={openModeFlow} rate="100%" version={2} />
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles['b-left']}>
          <Title version={2}>门禁流量统计</Title>
          <FlowStatis data={accessFlow} version={2} onChange={setAccessType} />
        </div>
        <div className={styles['b-right']}>
          <Title version={2} subtitle="本年度">
            人流画像
          </Title>
          <FlowPortrait data={peopleFlow} version={2} />
        </div>
      </div>
      {!!projectIds && !!userId && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </Main>
  )
}
export default AccessOverview
