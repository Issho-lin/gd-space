/*
 * @Author: liuyue
 * @Date: 2023-02-09 09:09:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 10:47:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Elevator } from '@/api/integration'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

/** 根据分类统计设备信息 **/
export function useFetchStatisticApi() {
  const [statistic, setStatistic] = useState<any>()
  const { run: fetchStatistic, loading } = useRequest(async (params: Elevator.StatisticByCategoryParams) => {
    try {
      const res: any = await Elevator.statisticByCategoryApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatistic(data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    statistic,
    fetchStatistic,
    loading
  }
}

/** 查询设备信息-根据项目  **/
export function useFetchDeviceListApi() {
  const [deviceList, setDeviceList] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchDeviceList, loading } = useRequest(async (params: Elevator.FetchDeviceListParams) => {
    try {
      const res: any = await Elevator.fetchDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    deviceList,
    total,
    fetchDeviceList,
    loading
  }
}

/** 设备导出 **/
export function useExportDeviceExcelApi() {
  const { run: exportDeviceExcel, loading } = useRequest(async (params: Elevator.ExportDeviceExcelParams) => {
    try {
      const res: any = await Elevator.exportDeviceExcelApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    exportDeviceExcel,
    loading
  }
}

/** 设备列表的告警记录  **/
export function useFetchDeviceWarnApi() {
  const [deviceWarnList, setDeviceWarnList] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchDeviceWarnList, loading } = useRequest(async (params: Elevator.FetchDeviceWarnParams) => {
    try {
      const res: any = await Elevator.fetchDeviceWarnApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceWarnList(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    deviceWarnList,
    total,
    fetchDeviceWarnList,
    loading
  }
}

/** 根据分类统计告警信息 **/
export function useFetchStatisticAlarmInfoApi() {
  const [statisticAlarmInfo, setStatisticAlarmInfo] = useState<any>()
  const { runAsync: fetchStatisticAlarmInfo, loading } = useRequest(async (params: Elevator.StatisticAlarmInfoParams) => {
    try {
      const res: any = await Elevator.statisticAlarmInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatisticAlarmInfo(data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    statisticAlarmInfo,
    fetchStatisticAlarmInfo,
    loading
  }
}

/** 查询告警列表-根据项目 **/
export function useFetchWarningListApi() {
  const [warningList, setWarningList] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const { runAsync: fetchWarningList, loading } = useRequest(async (params: Elevator.FetchWarningListParams) => {
    try {
      const res: any = await Elevator.fetchWarningListApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarningList(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    warningList,
    total,
    fetchWarningList,
    loading
  }
}

/** 导出 **/
export function useExportWarningExcelApi() {
  const { run: exportWarningExcel, loading: exportLoading } = useRequest(async (params: Elevator.ExportWarningExcelParams) => {
    try {
      const res: any = await Elevator.exportWarningExcelApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    exportWarningExcel,
    exportLoading
  }
}

/** 消警 **/
export function useRemoveAlarmApi() {
  const { runAsync: removeAlarm, loading } = useRequest(
    async (params: Elevator.RemoveAlarmParams, onSuccess?: () => void) => {
      try {
        const res: any = await Elevator.removeAlarmApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    removeAlarm,
    loading
  }
}
