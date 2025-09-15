/*
 * @Author: liuyue
 * @Date: 2023-02-17 10:00:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 14:30:17
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Energy } from '@/api/integration'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useCallback, useState } from 'react'

//抄表记录
export function useMeterReadingRecordApi() {
  const [total, setTotal] = useState(0)
  const [meterReadingList, setMeterReadingList] = useState([])
  const [meterReadingDetails, setMeterReadingDetails] = useState([])
  // 列表
  const { run: fetchMeterReadingList, loading } = useRequest(
    async (params: Energy.FetchMeterReadingRecordParams) => {
      try {
        const res: any = await Energy.fetchMeterReadingRecordApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMeterReadingList(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  // 导出
  const exportMeterReadingRecord = useRequest(
    async (params: Energy.ExportMeterReadingRecordParams) => {
      try {
        const res = await (<any>Energy.exportMeterReadingRecordApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  // 详情
  const { run: fetchMeterReadingDetailsList, loading: detailLoading } = useRequest(
    async (params: Energy.FetchMeterReadingDetailsParams) => {
      try {
        const res: any = await Energy.fetchMeterReadingDetailsApi(params)
        const { code, data } = res
        if (code === 200) {
          setMeterReadingDetails(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    meterReadingList,
    meterReadingDetails,
    fetchMeterReadingList,
    exportMeterReadingRecord,
    fetchMeterReadingDetailsList,
    detailLoading
  }
}

//实时记录
export function useMeterRealTimeRecordApi() {
  // 查询列表
  const [meterRealTimeList, setMeterRealTimeList] = useState([])
  const [total, setTotal] = useState(0)
  const { run: fetchMeterRealTimeList, loading } = useRequest(
    async (params: Energy.FetchMeterRealTimeRecordParams) => {
      try {
        const res: any = await Energy.fetchMeterRealTimeRecordApi(params)
        const { code, data } = res
        if (code === 200) {
          setMeterRealTimeList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true }
  )
  // 导出
  const { run: exportMeterRealTimeRecord, loading: exportLoading } = useRequest(
    async (params: Energy.ExportMeterRealTimeRecordParams) => {
      try {
        const res = await (<any>Energy.exportMeterRealTimeRecordApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    meterRealTimeList,
    total,
    loading,
    fetchMeterRealTimeList,
    exportMeterRealTimeRecord,
    exportLoading
  }
}

// 仪表配置
export function useMeterConfigApi() {
  const [total, setTotal] = useState(0)
  const [meterConfigList, setMeterConfigList] = useState<Energy.MeterConfigListType[]>([])
  /** 查询仪表配置 */
  const { run: fetchMeterConfigList, loading } = useRequest(
    async (params: Energy.MeterConfigListParams & PageType) => {
      try {
        const res = await Energy.fetchMeterConfigListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMeterConfigList(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 仪表配置添加 */
  const dispatchAddMeterConfig = useRequest(
    async (params: Energy.AddMeterConfigParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Energy.addMeterConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 仪表配置编辑 */
  const dispatchUpdateMeterConfig = useRequest(
    async (params: Energy.AddMeterConfigParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Energy.updateMeterConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 仪表配置删除 */
  const dispatchDelMeterConfig = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Energy.deleteMeterConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    [],
  )

  /** 仪表配置导出 */
  const dispatchExportMeterConfig = useRequest(async (params: Energy.MeterConfigListParams) => {
    try {
      const res = await (<any>Energy.exportMeterConfigListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  const [devTypeList, setDevTypeList] = useState<Energy.IMeterDeviceType[]>([])
  const [devTypeOpt, setDevTypeOpt] = useState<OptionsType[]>([])
  /** 产品类别查询 */
  const fetchMeterConfigDevTypeList = useCallback(async () => {
    try {
      const res = await Energy.fetchMeterDeviceTypeApi()
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setDevTypeList(data)
        setDevTypeOpt(
          data.map((item) => ({
            value: item.subCategoryId,
            label: item.subCategoryName,
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    total,
    meterConfigList,
    fetchMeterConfigList,
    dispatchAddMeterConfig,
    dispatchUpdateMeterConfig,
    dispatchDelMeterConfig,
    dispatchExportMeterConfig,
    devTypeList,
    devTypeOpt,
    fetchMeterConfigDevTypeList,
    loading
  }
}

export function useMeterConfigDevApi() {
  const [clientOpt, setClientOpt] = useState<OptionsType[]>([])
  /** 查询住户信息 */
  const fetchMeterConfigClient = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Energy.fetchMeterConfigClientApi(params)
      const { code, data } = res
      if (code === 200) {
        setClientOpt(
          data.map((item) => ({
            label: item.clientName,
            value: item.clientId,
            code: item.clientCode,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [devTotal, setDevTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<Energy.MeterConfigDeviceType[]>([])
  /** 分页查询设备信息 */
  const { run: fetchMeterConfigDevice, loading } = useRequest(async (params: Energy.MeterConfigDeviceParams) => {
    try {
      const res = await Energy.fetchMeterConfigDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setDevTotal(data.total)
        setDeviceList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  const [bindedDevIds, setBindedDevIds] = useState<string[]>([])
  /** 查询已关联的设备 */
  const fetchMeterConfigBindedDevice = useCallback(
    async (params: Energy.MeterConfigBindedDeviceParams) => {
      try {
        const res = await Energy.fetchMeterConfigBindedDeviceApi(params)
        const { code, data } = res
        if (code === 200) {
          setBindedDevIds(data.map((item) => item.deviceId))
        }
      } catch (error) {}
    },
    [],
  )

  // const [editDevList, setEditDevList] = useState<Energy.MeterConfigDeviceType[]>([])
  // const [editDevTotal, setEditDevTotal] = useState(0)
  /** 仪表配置编辑（分页查询设备信息） */
  const { run: fetchMeterConfigEditDevice, loading: editLoading } = useRequest(
    async (params: Energy.MeterConfigDeviceParams & { deviceIds: string }) => {
      try {
        const res = await Energy.fetchMeterConfigEditDeviceApi(params)
        const { code, data } = res
        if (code === 200) {
          setDevTotal(data.total)
          setDeviceList(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    clientOpt,
    fetchMeterConfigClient,
    devTotal,
    deviceList,
    loading,
    editLoading,
    fetchMeterConfigDevice,
    bindedDevIds,
    fetchMeterConfigBindedDevice,
    // editDevList,
    // editDevTotal,
    fetchMeterConfigEditDevice,
  }
}
