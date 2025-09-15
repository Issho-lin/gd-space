/*
 * @Author: linqibin
 * @Date: 2022-05-09 19:10:38
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-21 16:20:32
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BuildingLog } from '@/api/community'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useCallback, useState } from 'react'

export function useBuildingCurrentLogApi() {
  const [deviceClassify, setDeviceClassify] = useState<BuildingLog.DeviceClassifyType>()
  const [deviceRunData, setDeviceRunData] = useState<any>(undefined)
  // 获取设备树
  const fetchRunDeviceClassify = useCallback(
    async (params: BuildingLog.FetchDeviceClassifyParams) => {
      try {
        const res = await BuildingLog.fetchRunDeviceClassifyApi(params)
        const { code, data } = res
        if (code === 200) {
          console.log(data)
          setDeviceClassify(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 获取实时运行数据
  const fetchDeviceRunData = useCallback(
    async (params: BuildingLog.FetchRunDataParams, refresh?: boolean, success?: () => void) => {
      try {
        const res = await BuildingLog.fetchDeviceRunDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceRunData(
            data.data.FObject?.map((item, index) => ({
              ...item,
              order: index + 1,
            })),
          )
          if (refresh) {
            message.success('数据已刷新')
          }
          success?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 导出实时运行数据
  const dispatchExportCurrentData = useCallback(
    async (params: BuildingLog.ExportCurrentDataParams) => {
      try {
        const res: any = await BuildingLog.exportDeviceCurrentDataApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    fetchRunDeviceClassify,
    deviceClassify,
    fetchDeviceRunData,
    deviceRunData,
    setDeviceRunData,
    dispatchExportCurrentData,
  }
}

export function useBuildingHistoryLogApi() {
  const [deviceClassify, setDeviceClassify] = useState<BuildingLog.DeviceClassifyType>()
  const [historyData, setHistoryData] = useState<BuildingLog.HistoryDataType[]>([])
  const [total, setTotal] = useState(0)

  const fetchHistoryDeviceClassify = useCallback(
    async (params: BuildingLog.FetchDeviceClassifyParams) => {
      try {
        const res = await BuildingLog.fetchHistoryDeviceClassifyApi(params)
        const { code, data } = res
        if (code === 200) {
          console.log(data)
          setDeviceClassify(data)
        }
      } catch (err) {}
    },
    [],
  )

  const fetchDeviceHistoryData = useCallback(
    async (params: BuildingLog.FetchHistoryDataParams, refresh?: boolean) => {
      try {
        const res = await BuildingLog.fetchDeviceHistoryDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setHistoryData(data.data)
          setTotal(data.total)
          if (refresh) {
            message.success('数据已刷新')
          }
        }
      } catch (err) {}
    },
    [],
  )

  const dispatchExportHistoryData = useCallback(
    async (params: BuildingLog.ExportHistoryDataParams) => {
      try {
        const res: any = await BuildingLog.exportDeviceHistoryDataApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    deviceClassify,
    fetchHistoryDeviceClassify,
    total,
    historyData,
    setHistoryData,
    fetchDeviceHistoryData,
    dispatchExportHistoryData,
  }
}
