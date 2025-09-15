/*
 * @Author: linqibin
 * @Date: 2022-04-26 11:07:33
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-07 14:10:26
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import MainWithCard from '@/layouts/withCard'
import Card from './card'
import LeftList from './left'
import DataBoard from './board'
import Exception from './exception'
import MonitorMain from './main'
import { useApi, useAuth } from '@/hooks'
import { WebSocket } from '@/components'
import { initStatis, statisReducer } from './const'
import host from '@/api/host'
import styles from './index.module.less'
import type { MonitorDeviceType } from '@/api/community/building/monitor'

const BuildingDeviceMonitor: React.FC = () => {
  const { useBuildingMonitorApi } = useApi('BuildingMonitor')
  const {
    fetchBuildingMonitorDevice,
    deviceList,
    setDeviceList,
    fetchBuildingMonitorHouse,
    houseList,
    setHouseList,
    fetchBuildingMonitorHouseParent,
    houseParent,
    setHouseParent,
    fetchBuildingMonitorStatis,
  } = useBuildingMonitorApi()

  const { useBuildingDeviceApi } = useApi('BuildingDevice')
  const { dispatchAddCollectBuildingDevice, dispatchCancelCollectBuildingDevice } =
    useBuildingDeviceApi()

  const { userId } = useAuth()
  const webSocket = useRef<WebSocket>()

  const [projectId, setProjectId] = useState<number>()
  const [areaParentId, setAreaParentId] = useState<number>(-1)
  // 0代表全部区域
  const [areaId, setAreaId] = useState<number>(-1)
  const [deviceInfo, setDeviceInfo] = useState<MonitorDeviceType>()
  const [dataItemId, setDataItemId] = useState(0)
  // 更新设备列表是否联动监控数据项和图表
  const [refreshDevice, setRefreshDevice] = useState(false)
  // 所有设备统计
  const [statisData, setStatisData] = useReducer(statisReducer, initStatis)
  // 当前房间设备统计
  const [areaStatis, setAreaStatis] = useReducer(statisReducer, initStatis)
  // 分类tab栏数据
  const tabs = useMemo(() => {
    return houseParent.map((item) => ({
      value: item.areaParentId,
      label: item.areaParentName,
      isError: item.isError,
    }))
  }, [houseParent])
  // 设备房选择项
  const roomOptions = useMemo(() => {
    return houseList.map((item) => ({
      label: item.areaName,
      value: item.areaId,
    }))
  }, [houseList])
  // 切换项目
  const onProjectChange = useCallback((opt) => {
    console.log(1)
    setAreaParentId(-1)
    setAreaId(-1)
    setDeviceInfo(undefined)
    setDataItemId(0)
    setProjectId(opt?.value)
    setRefreshDevice(true)
  }, [])
  // 获取分类
  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchBuildingMonitorHouseParent({
      systemProjectId: projectId,
    })
  }, [fetchBuildingMonitorHouseParent, projectId])
  // 切换分类
  const onTabChange = useCallback((key) => {
    console.log(2)
    setAreaParentId(key)
    setAreaId(-1)
    setDeviceInfo(undefined)
    setDataItemId(0)
    setRefreshDevice(true)
  }, [])
  // 获取设备房
  useEffect(() => {
    if (!projectId || areaParentId === -1) {
      setHouseList([])
      return
    }
    fetchBuildingMonitorHouse({
      systemProjectId: projectId,
      areaParentId,
      isFocus: areaParentId === 0 ? 1 : undefined,
    })
  }, [areaParentId, fetchBuildingMonitorHouse, projectId, setHouseList])
  // 切换房间
  const onRoomChange = useCallback((key) => {
    // console.log(key)
    console.log(3)
    setAreaId((prev) => {
      if (prev === key) {
        return prev
      }
      setDeviceInfo(undefined)
      setDataItemId(0)
      setRefreshDevice(true)
      return key
    })
  }, [])
  // 查询设备
  const fetchDevice = useCallback(() => {
    if (!projectId || areaParentId === -1 || areaId === -1) {
      setDeviceList([])
      return
    }
    fetchBuildingMonitorDevice({
      systemProjectId: projectId,
      areaParentId,
      areaId,
      isFocus: areaParentId === 0 ? 1 : undefined,
    })
  }, [areaId, areaParentId, fetchBuildingMonitorDevice, projectId, setDeviceList])
  // 获取设备
  useEffect(() => {
    fetchDevice()
  }, [fetchDevice])
  // 选择设备
  const onDeviceChange = useCallback((item) => {
    console.log(4)
    console.log(item)
    setDeviceInfo((prev) => {
      if (prev?.id === item.id) {
        return prev
      }
      setDataItemId(0)
      return item
    })
  }, [])
  // 选择数据项
  const onDataItemChange = useCallback((key) => {
    setDataItemId(key)
  }, [])
  // 关注
  const onFocus = useCallback(
    (isFocus, devId) => {
      if (!projectId) {
        return
      }
      setRefreshDevice(false)
      if (isFocus === 1) {
        // 取消收藏
        dispatchCancelCollectBuildingDevice(
          {
            projectId,
            deviceId: devId,
          },
          () => {
            if (areaParentId === 0 && devId === deviceInfo?.id) {
              setRefreshDevice(true)
            }
            fetchDevice()
          },
        )
      } else if (isFocus === 0) {
        // 添加收藏
        dispatchAddCollectBuildingDevice(
          {
            projectId,
            deviceId: devId,
          },
          fetchDevice,
        )
      }
    },
    [
      areaParentId,
      deviceInfo?.id,
      dispatchAddCollectBuildingDevice,
      dispatchCancelCollectBuildingDevice,
      fetchDevice,
      projectId,
    ],
  )
  // 查询总设备统计
  useEffect(() => {
    ;(async () => {
      if (!projectId || areaParentId === -1) {
        setStatisData({
          deviceNum: '--',
          deviceRunningNum: '--',
          deviceErrorNum: '--',
          deviceAlarmNum: '--',
        })
        return
      }
      const res = await fetchBuildingMonitorStatis({
        systemProjectId: projectId,
        areaParentId,
        isFocus: areaParentId === 0 ? 1 : undefined,
      })
      if (!res) return
      setStatisData(res)
    })()
  }, [areaParentId, fetchBuildingMonitorStatis, projectId])
  // 查询当前房间设备统计
  useEffect(() => {
    ;(async () => {
      if (!projectId || areaParentId === -1 || areaId <= 0) {
        setAreaStatis({
          deviceNum: '--',
          deviceRunningNum: '--',
          deviceErrorNum: '--',
          deviceAlarmNum: '--',
        })
        return
      }
      const res = await fetchBuildingMonitorStatis({
        systemProjectId: projectId,
        areaParentId,
        areaId,
      })
      if (!res) return
      setAreaStatis(res)
    })()
  }, [areaId, areaParentId, fetchBuildingMonitorStatis, projectId])
  // 建立ws连接
  const onSocketOpen = useCallback((ws: WebSocket) => {
    webSocket.current = ws
  }, [])
  // 监听ws推送
  const onSocketMessage = useCallback(
    (content) => {
      try {
        const { type, msg } = content
        const res = JSON.parse(msg)
        console.log(res)
        console.log(type)
        switch (type) {
          case 'deviceListAlarmAreaParent':
          case 'deviceListAlarmArea':
            // 统计+设备列表
            const { monitoringVOList, ...rest } = res
            setRefreshDevice(false)
            setDeviceList(monitoringVOList)
            if (type.endsWith('Parent')) {
              // 全部区域
              setStatisData(rest)
            } else {
              // 当前房间
              setAreaStatis(rest)
            }
            break
          case 'deviceParamAlarm':
            // 设备房分组
            setHouseParent(res)
            break

          default:
            break
        }
      } catch (err) {}
    },
    [setDeviceList, setHouseParent],
  )
  // 发送ws：统计+设备列表
  useEffect(() => {
    if (!webSocket.current || !projectId || areaParentId === -1 || areaId === -1) {
      return
    }
    // 全部区域
    if (areaId === 0) {
      webSocket.current.send(`deviceListAlarmAreaParent-${projectId}#${areaParentId}`)
    } else {
      // 当前房间
      webSocket.current.send(`deviceListAlarmArea-${projectId}#${areaParentId}#${areaId}`)
    }
  }, [areaId, areaParentId, projectId])

  // 发送ws：设备房分组
  useEffect(() => {
    if (!webSocket.current || !projectId) {
      return
    }
    webSocket.current.send(`deviceParamAlarm-${projectId}`)
  }, [projectId])

  return (
    <MainWithCard
      card={<Card tabs={tabs} onProjectChange={onProjectChange} onTabChange={onTabChange} />}
      content={
        <div
          className={styles.content}
          style={{
            height: !!tabs?.length ? 'calc(100% - 118px)' : 'calc(100% - 76px)',
          }}
        />
      }
    >
      <div className={styles.left}>
        <LeftList
          roomOptions={roomOptions}
          list={deviceList}
          onRoomChange={onRoomChange}
          onDeviceChange={onDeviceChange}
          statis={areaId <= 0 ? statisData.slice(1) : areaStatis.slice(1)}
          onFocus={onFocus}
          refresh={refreshDevice}
        />
        <MonitorMain
          active={dataItemId}
          deviceInfo={deviceInfo}
          projectId={projectId}
          onChange={onDataItemChange}
          status={
            (deviceInfo?.alarmData || null) === '1' ? 0 : deviceInfo?.collectData === '1.0' ? 1 : 2
          }
        />
      </div>
      <div className={styles.right}>
        <DataBoard data={statisData} />
        <Exception projectId={projectId} />
      </div>
      {!!userId && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </MainWithCard>
  )
}
export default BuildingDeviceMonitor
