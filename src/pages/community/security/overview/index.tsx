/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:06:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 14:24:00
 * @Description: 安防概览
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Title from '@/pages/community/access/overview/title'
import styles from './index.module.less'
import Main from '@/layouts/main'
import ProjectInfo from '@/pages/community/access/overview/projectInfo'
import DataStatis from '@/pages/community/access/overview/dataStatis'
import RealTimeAlarm from './realTimeAlarm'
import VideoEventStatis from './videoEventStatis'
import WatchmanStatis from './watchmanStatis'
import { useResize, useAuth, useApi } from '@/hooks'
import { useMemo, useCallback, useEffect } from 'react'
import AbnormalStatis from './abnormalStatis'
import { WebSocket } from '@/components'
import host from '@/api/host'
// import { useModel } from 'umi'
import dayjs from 'dayjs'
import { useUserResStore } from '@store/user'
import icon1 from '@/assets/img/overview/icon-8.png'
import icon2 from '@/assets/img/overview/icon-7.png'
import icon3 from '@/assets/img/overview/icon-9.png'
import icon4 from '@/assets/img/overview/icon-6.png'

const SecurityOverview: React.FC = () => {
  const { useDayStatisticAPi } = useApi('SecurityOverview')
  const { todayInfo, setTodayInfo, projectIds, fetchDayStatistic, alarmLists, setAlarmLists } =
    useDayStatisticAPi() // 日统计信息

  const [size] = useResize()

  const { userId } = useAuth()

  useEffect(() => {
    fetchDayStatistic()
  }, [fetchDayStatistic])

  //WebSocket
  // const { projectNum } = useModel('useOrgRes')
  const projectNum = useUserResStore((state) => state.projectNum)

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      ws.send(`videoOverview-${projectIds}`)
    },
    [projectIds],
  )

  const onSocketMessage = useCallback(
    (evt) => {
      try {
        console.log(evt)
        const { type, msg } = evt
        if (type !== 'videoOverview') {
          return
        }
        const { event, statistics } = JSON.parse(msg)

        const e = {
          ...event,
          eventTime: dayjs(event.eventTime).format('HH:mm:ss'),
        }

        setTodayInfo((tmp: any) => ({
          ...tmp,
          total: statistics.total,
          online: statistics.onLine,
          offline: statistics.offLine,
        }))

        setAlarmLists((p: any) => {
          return [e, ...p]
        })
      } catch (err) {}
    },
    [setAlarmLists, setTodayInfo],
  )

  const equipmentInfo = useMemo(() => {
    return [
      {
        key: 'deviceTotal',
        name: '设备总数',
        value: todayInfo.total || 0,
        map: 'total',
        color: '#2C63F6',
      },
      {
        key: 'online',
        name: '在线',
        value: todayInfo.online || 0,
        map: 'online',
        color: '#2C63F6',
      },
      {
        key: 'offline',
        name: '离线',
        value: todayInfo.offline || 0,
        map: 'offline',
        color: '#2C63F6',
      },
    ]
  }, [todayInfo])

  const watchmanInfo = useMemo(() => {
    return [
      {
        key: 'todayPatrol',
        name: '今日巡更次数',
        value: todayInfo.todayPatrol || 0,
        color: '#EA5532',
      },
      {
        key: 'taskCompletionRate',
        name: '今日任务完成率',
        value: todayInfo.taskCompletionRate ? todayInfo.taskCompletionRate + '%' : '--',
        color: '#EA5532',
      },
    ]
  }, [todayInfo])

  return (
    <Main className={styles['security-over-view']}>
      <div className={styles.top}>
        <div className={styles['t-left']}>
          <div>
            <Title version={2} subtitle={`项目数：${projectNum}`}>
              项目信息
            </Title>
            <ProjectInfo count={30} version={2} />
          </div>
          <DataStatis
            data={equipmentInfo}
            valueSize={18}
            style={{
              marginTop: 20,
              marginBottom: 20,
              paddingLeft: 25,
              paddingRight: size <= 1280 ? 24 : 64,
            }}
            iconArr={[icon1, icon2, icon3]}
          />
        </div>
        <div className={styles['t-center']}>
          <Title version={2}>任务异常数量</Title>

          <div className={styles.baseInfo}>
            <div className={styles.today}>
              今日异常（次）<span className={styles.num}>{todayInfo.todayUnusual}</span>
            </div>
          </div>
          <AbnormalStatis />
        </div>
        <div className={styles['t-right']}>
          <div className={styles.panel}>
            <DataStatis
              data={watchmanInfo}
              valueSize={18}
              style={{
                width: '100%',
                marginTop: 0,
                paddingLeft: 0,
                paddingRight: 0,
                justifyContent: 'space-around',
              }}
              iconArr={[icon1, icon4]}
            />
          </div>
          <Title version={2} style={{ paddingLeft: 0 }}>
            实时告警
          </Title>
          <RealTimeAlarm data={alarmLists} />
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles['b-left']}>
          <Title version={2}>视频事件</Title>
          <div className={styles.baseInfo}>
            <div className={styles.today}>
              今日事件<span className={styles.num}>{todayInfo.videoEvent}</span>
            </div>
          </div>
          <VideoEventStatis />
        </div>
        <div className={styles['b-right']}>
          <Title version={2}>巡更次数</Title>
          <WatchmanStatis />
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
export default SecurityOverview
