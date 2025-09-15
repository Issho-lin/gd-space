/*
 * @Author: linqibin
 * @Date: 2022-05-18 08:48:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-12 09:09:47
 * @Description: 楼控设备监控api相关hooks
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BuildingMonitor } from '@/api/community'
import { useCallback, useState } from 'react'

export function useBuildingMonitorApi() {
  const [houseParent, setHouseParent] = useState<BuildingMonitor.MonitorHouseParentType[]>([])
  const [houseList, setHouseList] = useState<BuildingMonitor.MonitorHouseType[]>([])
  const [deviceList, setDeviceList] = useState<BuildingMonitor.MonitorDeviceType[]>([])
  const [deviceListNew, setDeviceListNew] = useState<BuildingMonitor.MonitorDeviceNewType[]>([])
  const [dataItem, setDataItem] = useState<BuildingMonitor.MonitorItemType[]>([])
  const [chartData, setChartData] = useState<BuildingMonitor.MonitorLineType>({
    unit: '',
    max: '',
    data: [],
  })
  const [typeAndError, setTypeAndError] = useState<BuildingMonitor.TypeAndErrorType>()
  const [statisData, setStatisData] = useState([
    {
      label: '设备数量',
      value: '--',
    },
    {
      label: '运行',
      value: '--',
    },
    {
      label: '故障',
      value: '--',
    },
    {
      label: '告警',
      value: '--',
    },
  ])
  // 查询设备房分组
  const fetchBuildingMonitorHouseParent = useCallback(
    async (params: BuildingMonitor.FetchMonitorHouseParentParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorHouseParentApi(params)
        const { code, data } = res
        if (code === 200) {
          setHouseParent(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 查询设备房
  const fetchBuildingMonitorHouse = useCallback(
    async (params: BuildingMonitor.FetchMonitorHouseParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorHouseApi(params)
        const { code, data } = res
        if (code === 200) {
          setHouseList(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 查询设备
  const fetchBuildingMonitorDevice = useCallback(
    async (params: BuildingMonitor.FetchMonitorDeviceParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorDeviceApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceList(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 查询设备-包含异常与数据项
  const fetchBuildingMonitorDeviceNew = useCallback(
    async (params: BuildingMonitor.FetchMonitorDeviceParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorDeviceNewApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceListNew(data)
        }
      } catch (err) {}
    },
    [],
  )
  //   查询监控数据项
  const fetchBuildingMonitorItem = useCallback(
    async (params: BuildingMonitor.FetchMonitorItemParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorItemApi(params)
        const { code, data } = res
        if (code === 200) {
          // console.log(data)
          setDataItem(data)
        }
      } catch (err) {}
    },
    [],
  )
  //   查询监控数据图表
  const fetchBuildingMonitorLine = useCallback(
    async (params: BuildingMonitor.FetchMonitorLineParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorLineApi(params)
        const { code, data } = res
        if (code === 200 || code === 0) {
          // console.log(data)
          setChartData(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 查询设备类型和异常数
  const fetchBuildingMonitorTypeAndError = useCallback(
    async (params: BuildingMonitor.FetchTypeAndErrorParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorTypeAndErrorApi(params)
        const { code, data } = res
        if (code === 200) {
          setTypeAndError(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 设备数量统计
  const fetchBuildingMonitorStatis = useCallback(
    async (params: BuildingMonitor.FetchStatisParams) => {
      try {
        const res = await BuildingMonitor.fetchBuildingMonitorStatisApi(params)
        const { code, data } = res
        if (code === 200) {
          // console.log(data)
          const _data = [
            {
              label: '设备数量',
              value: data.deviceNum.toLocaleString(),
            },
            {
              label: '运行',
              value: data.deviceRunningNum.toLocaleString(),
            },
            {
              label: '故障',
              value: data.deviceErrorNum.toLocaleString(),
            },
            {
              label: '告警',
              value: data.deviceAlarmNum.toLocaleString(),
            },
          ]
          setStatisData(_data)
          return data
        }
      } catch (err) {}
    },
    [],
  )
  return {
    houseParent,
    setHouseParent,
    fetchBuildingMonitorHouseParent,
    houseList,
    setHouseList,
    fetchBuildingMonitorHouse,
    deviceList,
    setDeviceList,
    fetchBuildingMonitorDevice,
    dataItem,
    setDataItem,
    fetchBuildingMonitorItem,
    chartData,
    setChartData,
    fetchBuildingMonitorLine,
    typeAndError,
    setTypeAndError,
    fetchBuildingMonitorTypeAndError,
    statisData,
    fetchBuildingMonitorStatis,
    fetchBuildingMonitorDeviceNew,
    deviceListNew,
    setDeviceListNew,
  }
}
