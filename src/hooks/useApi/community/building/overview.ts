/*
 * @Author: liuyue
 * @Date: 2022-05-17 18:24:00
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-20 17:26:15
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { BuildingOverview } from '@/api/community'
import { useCallback, useState } from 'react'

//设备统计
export function useDeviceStatisticAPi() {
  const [deviceStatistic, setDeviceStatistic] = useState<any>()
  const FetchDeviceStatistic = useCallback(async () => {
    try {
      const res: any = await BuildingOverview.FetchDeviceStatistic()
      const { code, data } = res
      if (code === 200) {
        setDeviceStatistic(data)
      }
    } catch (err) {}
  }, [])
  return {
    deviceStatistic,
    FetchDeviceStatistic,
  }
}

//告警统计
export function useInspectionItemInfoAPi() {
  const [alarmData, setAlarmData] = useState<any>([
    { value: 0, name: '轻微' },
    { value: 0, name: '中等' },
    { value: 0, name: '严重' },
  ])
  const [alarmTypeList, setAlarmTypeList] = useState<any>([])

  const fetchInspectionItemInfo = useCallback(async (params: BuildingOverview.dateTypeParams) => {
    try {
      const res: any = await BuildingOverview.FetchAlarmOverView(params)
      const { code, data } = res
      if (code === 200) {
        setAlarmTypeList(data.alarmTypeList || [])
        setAlarmData([
          { value: data.lightAlarm || 0, name: '轻微' },
          { value: data.middleAlarm || 0, name: '中等' },
          { value: data.weightAlarm || 0, name: '严重' },
        ])
      } else {
        setAlarmTypeList([])
        setAlarmData([
          { value: 0, name: '轻微' },
          { value: 0, name: '中等' },
          { value: 0, name: '严重' },
        ])
      }
    } catch (err) {}
  }, [])

  return {
    alarmData,
    alarmTypeList,
    fetchInspectionItemInfo,
  }
}

//拉取设备实时数据
export function useDeviceDataAPi() {
  const FetchDeviceData = useCallback(async () => {
    try {
      await BuildingOverview.FetchDeviceData()
    } catch (err) {}
  }, [])
  return {
    FetchDeviceData,
  }
}

//设备分类数量
export function useTotalEnergyDeviceTypeDescAPi() {
  const [totalEnergyDeviceTypeDesc, setTotalEnergyDeviceTypeDesc] = useState<any>()
  const FetchTotalEnergyDeviceTypeDesc = useCallback(
    async (params: BuildingOverview.dateTypeParams) => {
      try {
        const res: any = await BuildingOverview.FetchTotalEnergyDeviceTypeDesc(params)
        const { code, data } = res
        if (code === 200) {
          setTotalEnergyDeviceTypeDesc(data.slice(0, 6) || [])
        }
      } catch (err) {}
    },
    [],
  )
  return {
    totalEnergyDeviceTypeDesc,
    FetchTotalEnergyDeviceTypeDesc,
  }
}

//能耗态势
export function useEnergyViewAPi() {
  const [energyView, setEnergyView] = useState<any>([])
  const FetchEnergyView = useCallback(async (params: BuildingOverview.EnergyViewParams) => {
    try {
      const res: any = await BuildingOverview.FetchEnergyView(params)
      const { code, data } = res
      if (code === 200) {
        setEnergyView(data)
      } else {
        setEnergyView([])
      }
    } catch (err) {}
  }, [])
  return {
    energyView,
    FetchEnergyView,
  }
}

//实时告警
export function useAlarmRealDataAPi() {
  const [timeAlarmdata, setTimeAlarmData] = useState([])
  const FetchAlarmRealData = useCallback(async () => {
    try {
      const res: any = await BuildingOverview.FetchAlarmRealDataApi()

      const { msg } = res
      const val = JSON.parse(msg)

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
    } catch (err) {}
  }, [])
  return {
    timeAlarmdata,
    FetchAlarmRealData,
    setTimeAlarmData,
  }
}
