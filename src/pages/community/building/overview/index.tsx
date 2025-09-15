/*
 * @Author: liuyue
 * @Date: 2022-04-27 10:56:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:59:20
 * @Description: 楼控概览
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Title from '@/pages/community/access/overview/title'
import styles from './index.module.less'
import Main from '@/layouts/withCard'
import ProjectInfo from '@/pages/community/access/overview/projectInfo'
import DataStatis from '@/pages/community/access/overview/dataStatis'
import { useResize, useApi } from '@/hooks'
import { useMemo, useEffect, useState, useCallback } from 'react'
import EnergyStatis from './energyStatis'
import AlarmStatistics from './alarmStatistics'
import DeviceStatistics from './deviceStatistics'
import RealTimeAlarm from './realTimeAlarm'
// import { useModel } from 'umi'
import { Select } from '@/components'

import { WebSocket } from '@/components'
import host from '@/api/host'
import { useAuth } from '@/hooks'
import cx from 'classnames'
import { useUserResStore } from '@store/user'
import { useStyleStore } from '@store/style'

const energyOptions = [
  {
    label: '能耗态势（电）',
    value: 1,
  },
  {
    label: '能耗态势（水）',
    value: 2,
    disabled: true,
  },
  {
    label: '能耗态势（气）',
    value: 3,
    disabled: true,
  },
  {
    label: '能耗态势（油）',
    value: 4,
    disabled: true,
  },
]

const SecurityOverview: React.FC = () => {
  const { useDeviceDataAPi, useDeviceStatisticAPi, useAlarmRealDataAPi } =
    useApi('BuildingOverview')
  const { deviceStatistic, FetchDeviceStatistic } = useDeviceStatisticAPi() //设备统计
  const { FetchDeviceData } = useDeviceDataAPi() //拉取设备实时数据
  const { timeAlarmdata, setTimeAlarmData, FetchAlarmRealData } = useAlarmRealDataAPi() //实时告警

  const [size] = useResize()
  const projectNum = useUserResStore(state => state.projectNum)

  const [energyTypeId, setEnergyTypeId] = useState<number>(1)

  const { buildstyle } = useStyleStore()

  useEffect(() => {
    FetchDeviceStatistic()
  }, [FetchDeviceStatistic])

  useEffect(() => {
    FetchDeviceData()
  }, [FetchDeviceData])

  useEffect(() => {
    FetchAlarmRealData()
  }, [FetchAlarmRealData])

  const equipmentInfo = useMemo(() => {
    return [
      {
        key: 'deviceTotal',
        name: '设备总数',
        value: deviceStatistic?.total || 0,
        map: 'total',
        color: buildstyle !== 'darker' ? '#2C63F6' : '#848FC1',
      },
      {
        key: 'online',
        name: '设备区域数',
        value: deviceStatistic?.areaTotal || 0,
        map: 'online',
        color: buildstyle !== 'darker' ? '#2C63F6' : '#848FC1',
      },
    ]
  }, [buildstyle, deviceStatistic])

  const projectIds = useMemo(() => {
    return deviceStatistic?.projectIds
  }, [deviceStatistic])

  //WebSocket
  const { userId } = useAuth()

  const [deviceData, setDeviceData] = useState<any>([
    { value: 0, name: '在线' },
    { value: 0, name: '离线' },
  ])

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      ws.send(`alarmRealDataOverview-${projectIds}`)
      ws.send(`platformDeviceOverview-${projectIds}`)
    },
    [projectIds],
  )

  const onSocketMessage = useCallback(
    (evt) => {
      try {
        console.log(evt)
        const { type, msg } = evt
        const val = JSON.parse(msg)

        if (type === 'alarmRealDataOverview') {
          const list = val.map((item: any) => {
            return {
              ...item,
              alarmDate:
                item?.alarmDate?.split(' ')[0]?.split('-')[1] +
                '-' +
                item.alarmDate?.split(' ')[0]?.split('-')[2] +
                ' ' +
                item.alarmDate?.split(' ')[1],
            }
          })
          setTimeAlarmData(list || [])
        }

        if (type === 'platformDeviceOverview') {
          setDeviceData([
            { value: val.online || 0, name: '在线' },
            { value: val.offline || 0, name: '离线' },
          ])
        }
      } catch (err) {}
    },
    [setTimeAlarmData],
  )

  return (
    <Main
      content={<div className={cx(styles.content, styles[buildstyle])} />}
      className={styles['security-over-view']}
    >
      <div className={styles.top}>
        <div className={styles['t-left']}>
          <Title version={buildstyle !== 'darker' ? 2 : 3} subtitle={`项目数：${projectNum}`}>
            项目信息
          </Title>
          <ProjectInfo count={30} style={{ marginTop: 16 }} />
          <DataStatis
            data={equipmentInfo}
            valueSize={18}
            style={{
              marginTop: 30,
              marginBottom: 0,
              paddingLeft: 25,
              paddingRight: size <= 1280 ? 24 : 64,
            }}
          />
        </div>

        <div className={styles['t-center']}>
          <Title version={buildstyle !== 'darker' ? 2 : 3}>告警统计</Title>
          <AlarmStatistics />
        </div>

        <div className={styles['t-right']}>
          <Title version={buildstyle !== 'darker' ? 2 : 3}>实时告警</Title>
          <RealTimeAlarm timeAlarmdata={timeAlarmdata} />
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles['b-left']}>
          <Title version={buildstyle !== 'darker' ? 2 : 3}>设备数态势（按设备类型）</Title>
          <DeviceStatistics deviceData={deviceData} />
        </div>

        <div className={styles['b-right']}>
          <Title version={buildstyle !== 'darker' ? 2 : 3}>
            <Select
              style={{ width: 140, marginRight: 8, marginLeft: 8 }}
              options={energyOptions}
              value={energyTypeId}
              onChange={(v) => {
                setEnergyTypeId(v)
              }}
            />
          </Title>
          <EnergyStatis />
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
