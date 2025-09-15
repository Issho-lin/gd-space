/*
 * @Author: linqibin
 * @Date: 2022-07-08 10:42:35
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-15 17:04:30
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { useApi, useAuth } from '@/hooks'
import { Icon, Search, WebSocket } from '@/components'
import Card from './card'
import RoomSelector from './room'
import Statis from './statis'
import Device from './device'
import { initStatis, statisReducer } from '../const'
import Exception from '../exception'
import cx from 'classnames'
import host from '@/api/host'
import styles from './index.module.less'

const BuildingDeviceMonitor: React.FC = () => {
  const { useBuildingMonitorApi } = useApi('BuildingMonitor')
  const {
    fetchBuildingMonitorHouseParent,
    houseParent,
    setHouseParent,
    fetchBuildingMonitorHouse,
    houseList,
    setHouseList,
    fetchBuildingMonitorStatis,
    // fetchBuildingMonitorDevice,
    // deviceList,
    // setDeviceList,
    fetchBuildingMonitorDeviceNew,
    deviceListNew,
    setDeviceListNew,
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
  // 当前房间设备统计
  const [areaStatis, setAreaStatis] = useReducer(statisReducer, initStatis)
  // 搜索设备名称
  const [searchKey, setSearchKey] = useState('')
  const [collapse, setCollapse] = useState(false)

  // 切换项目
  const onProjectChange = useCallback((opt) => {
    setProjectId(opt?.value)
    setAreaParentId(-1)
    setAreaId(-1)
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
  // 分类tab栏数据
  const tabs = useMemo(() => {
    return houseParent.map((item) => ({
      value: item.areaParentId,
      label: item.areaParentName,
      isError: item.isError,
    }))
  }, [houseParent])
  // 切换分类
  const onTabChange = useCallback((key) => {
    setAreaParentId(key)
    setAreaId(-1)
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
  // 设备房选择项
  const roomOptions = useMemo(() => {
    return houseList.map((item) => ({
      label: item.areaName,
      value: item.areaId,
    }))
  }, [houseList])

  // 切换房间
  const onRoomChange = useCallback((key) => {
    // console.log(key)
    setAreaId((prev) => {
      if (prev === key) {
        return prev
      }
      // setDeviceInfo(undefined)
      // setDataItemId(0)
      // setRefreshDevice(true)
      return key
    })
  }, [])

  // 查询当前房间设备统计
  useEffect(() => {
    ;(async () => {
      if (!projectId || areaParentId < 0 || areaId < 0) {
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
        isFocus: areaParentId === 0 ? 1 : undefined,
      })
      if (!res) return
      setAreaStatis(res)
    })()
  }, [areaId, areaParentId, fetchBuildingMonitorStatis, projectId])

  // 查询设备
  const fetchDevice = useCallback(() => {
    if (!projectId || areaParentId === -1 || areaId === -1) {
      setDeviceListNew([])
      return
    }
    fetchBuildingMonitorDeviceNew({
      systemProjectId: projectId,
      areaParentId,
      areaId,
      isFocus: areaParentId === 0 ? 1 : undefined,
    })
  }, [areaId, areaParentId, fetchBuildingMonitorDeviceNew, projectId, setDeviceListNew])
  // 获取设备
  useEffect(() => {
    fetchDevice()
  }, [fetchDevice])

  // 关注
  const onFocus = useCallback(
    (isFocus, devId) => {
      if (!projectId) {
        return
      }
      if (isFocus === 1) {
        // 取消收藏
        dispatchCancelCollectBuildingDevice(
          {
            projectId,
            deviceId: devId,
          },
          fetchDevice,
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
    [dispatchAddCollectBuildingDevice, dispatchCancelCollectBuildingDevice, fetchDevice, projectId],
  )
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
        console.log(type, res)
        switch (type) {
          case 'deviceListAlarmAreaParent':
          case 'deviceListAlarmArea':
            // 统计+设备列表
            const { monitoringVOList, ...rest } = res
            setAreaStatis(rest)
            if (monitoringVOList?.length > 0) {
              setDeviceListNew((prev) => {
                return prev.map((item, index) => {
                  const cur = monitoringVOList[index]
                  if (!cur) {
                    return item
                  }
                  return {
                    ...item,
                    alarmData: cur.alarmData,
                    collectData: cur.collectData,
                  }
                })
              })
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
    [setDeviceListNew, setHouseParent],
  )
  // 发送ws：设备房分组
  useEffect(() => {
    if (!webSocket.current || !projectId) {
      return
    }
    webSocket.current.send(`deviceParamAlarm-${projectId}`)
  }, [projectId])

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

  return (
    <>
      <Card tabs={tabs} onProjectChange={onProjectChange} onTabChange={onTabChange} />
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.selector}>
            <div className={styles.left}>
              <RoomSelector roomOptions={roomOptions} onChange={onRoomChange} />
              <Statis data={areaStatis} />
            </div>
            <Search className={styles.search} placeholder="搜索设备名称" onSearch={setSearchKey} />
          </div>
          <Device
            searchKey={searchKey}
            data={deviceListNew}
            projectId={projectId}
            collapse={collapse}
            onFocus={onFocus}
          />
        </div>
        <div className={cx(styles.right, { [styles.collapsed]: collapse })}>
          <Exception
            projectId={projectId}
            width={194}
            height="calc(100vh - 108px - 100px - 74px)"
          />
        </div>
        {collapse ? (
          <div className={styles.expand} onClick={() => setCollapse(false)}>
            <Icon name="back" color="#FFFFFF" size={14} />
            <span>异常记录</span>
          </div>
        ) : (
          <div className={styles.shrink} onClick={() => setCollapse(true)}>
            <Icon name="rightArrow" color="#FFFFFF" size={16} />
          </div>
        )}
      </div>
      {!!userId && (
        <WebSocket
          url={`${host.ws}://${host.target}/webSocket/${userId}`}
          onMessage={onSocketMessage}
          onOpen={onSocketOpen}
        />
      )}
    </>
  )
}
export default BuildingDeviceMonitor
