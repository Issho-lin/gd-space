/*
 * @Author: linqibin
 * @Date: 2023-02-23 10:50:40
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-07 11:29:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useMemo, useState } from 'react'
import { Device } from '@/api/building'
import { message } from 'antd'
import { downloadExcel } from '@/utils/file'
import { isJSON } from '@/utils/tool'
import dayjs from 'dayjs'
import { useRequest } from 'ahooks'

/** 设备列表*/
export function useDeviceApi() {
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState([])
  const [allKeys, setAllKeys] = useState<number[]>([])
  const [productOp, setProductOp] = useState<OptionsType[]>([])
  const [deviceStatistic, setDeviceStatistic] = useState<any>([])
  //列表
  const { run: fetchDeviceList, loading } = useRequest(
    async (params: Device.deviceListParams) => {
      try {
        const res: any = await Device.fetchDeviceListApi(params)
        // @ts-ignore
        const { code, data, ext } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(data?.data || [])
          if (params.pageNum === 1) {
            setAllKeys(ext ?? [])
          }
        }
      } catch (error) {}
    },
    { manual: true },
  )

  //产品
  const fetchProductOp = useCallback(async (params: Device.productOpParams) => {
    try {
      const res: any = await Device.fetchProductOpApi(params)
      const { code, data } = res
      if (code === 200) {
        setProductOp(
          data?.map((item: any) => {
            return {
              label: item.name,
              value: item.id,
              code: item.code,
            }
          }),
        )
      }
    } catch (error) {}
  }, [])

  //设备统计信息
  const { run: fetchDeviceStatistic, loading: statLoading } = useRequest(
    async (params: Device.deviceStatisticParams) => {
      try {
        const res: any = await Device.fetchDeviceStatisticApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceStatistic([
            {
              label: '设备总数',
              value: data?.total,
            },
            {
              label: '当前在线',
              value: data?.onLine,
            },
            {
              label: '离线设备',
              value: data?.offLine,
            },
            {
              label: '告警数量',
              value: data?.alarmCount,
            },
          ])
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 启停控制 */
  const { run: dispatchDevSwitchCtrl, loading: ctrlLoading } = useRequest(
    async (params: Device.SwitchCtrlParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Device.deviceSwitchCtrlApi(params)
        console.log(res)
        if (res.code === 1) {
          message.success(res.message)
          onSuccess?.()
        } else {
          message.warning(res.message)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const { run: ctrlWaterIrrigation, loading: irrigationLoading } = useRequest(
    async (params: Device.ReqCtrlWaterIrrigation, onSuccess?: VoidFunction) => {
      try {
        const res = await Device.ctrlWaterIrrigationApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  return {
    total,
    deviceList,
    loading,
    allKeys,
    productOp,
    deviceStatistic,
    statLoading,
    fetchDeviceList,
    fetchProductOp,
    fetchDeviceStatistic,
    dispatchDevSwitchCtrl,
    ctrlLoading,
    irrigationLoading,
    ctrlWaterIrrigation,
  }
}

export function useDeviceDataApi() {
  const [deviceDetail, setDeviceDetail] = useState<Device.ResDeviceDetail>()
  const { run: getDeviceDetail, loading: devDetailLoading } = useRequest(
    async (params: Device.ReqDeviceDetail) => {
      try {
        const res = await Device.getDeviceDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceDetail(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const exportDeviceData = useRequest(
    async (params: Device.ReqExportDeviceData) => {
      try {
        const res = await (<any>Device.exportDeviceDataApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const [deviceData, setDeviceData] = useState<any[]>([])
  const [deviceDataTotal, setDeviceDataTotal] = useState(0)
  const { run: getDeviceData, loading: devDataLoading } = useRequest(
    async (params: Device.ReqDeviceData) => {
      try {
        const res = await Device.getDeviceDataApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceData(
            data.records.map((item) => ({
              ...item,
              ...(isJSON(item.data) ? JSON.parse(item.data) : {}),
            })),
          )
          setDeviceDataTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const [tableHeader, setTableHeader] = useState<Device.ResDevTableHeader[]>([])
  const { run: getDevTableHeader, loading: devHeaderLoading } = useRequest(
    async (params: Device.ReqDevTableHeader) => {
      try {
        const res = await Device.getDevTableHeaderApi(params)
        const { code, data } = res
        if (code === 200) {
          setTableHeader(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const columns = useMemo(() => {
    if (!tableHeader?.length) {
      return null
    }
    const header = tableHeader.map((item) => {
      if (item.children?.length) {
        return {
          title: item.dataItemName,
          children: item.children.map((child) => ({
            key: child.dataItemCode,
            dataIndex: child.dataItemCode,
            title: child.unit ? `${child.dataItemName}（${child.unit}）` : child.dataItemName,
            render: (v: string) => {
              if (isJSON(child.keyValue)) {
                return JSON.parse(child.keyValue)[v]
              }
              return v
            },
          })),
        }
      }
      return {
        key: item.dataItemCode,
        title: item.unit ? `${item.dataItemName}（${item.unit}）` : item.dataItemName,
        render: (v: string) => {
          if (isJSON(item.keyValue)) {
            return JSON.parse(item.keyValue)[v]
          }
          return v
        },
      }
    })

    return [
      {
        key: 'collectTime',
        title: '数据时间',
        render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      ...header,
    ]
  }, [tableHeader])

  const { run: exportDeviceDataReal, loading: exportRelDataLoading } = useRequest(
    async (params: Device.ReqDeviceDataExport) => {
      try {
        const res: any = await Device.exportDeviceDataRealApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const {
    run: getProductProperty,
    data: productProperty,
    loading: propertyLoading,
  } = useRequest(
    async (params: Device.ReqProductProperty) => {
      try {
        const res = await Device.getProductPropertyApi(params)
        if (res.code === 200) {
          console.log(res.data.map((item) => item.dataItemCode))
          return res.data.map((item) => ({
            key: item.dataItemCode,
            title: item.unit ? `${item.dataItemName}（${item.unit}）` : item.dataItemName,
            ...item,
          }))
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    deviceDetail,
    devDetailLoading,
    getDeviceDetail,
    exportDeviceData,
    deviceData,
    devDataLoading,
    deviceDataTotal,
    getDeviceData,
    tableHeader,
    getDevTableHeader,
    columns,
    devHeaderLoading,
    exportDeviceDataReal,
    exportRelDataLoading,
    getProductProperty,
    productProperty,
    propertyLoading,
  }
}

export function useCtrlAirConditionalApi() {
  const onOffControlAirConditionalTerminal = useRequest(
    async (params: Device.ReqCtrlAirConditionalTerminal, onSuccess?: VoidFunction) => {
      try {
        const res = await Device.onOffControlAirConditionalTerminalApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const controlAirConditional = useRequest(
    async (params: Device.ReqCtrlAirConditional, onSuccess?: VoidFunction) => {
      try {
        const res = await Device.controlAirConditionalApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    onOffControlAirConditionalTerminal,
    controlAirConditional,
  }
}

export function useDynamicDeviceData() {
  const { run: getDynamicRoomDeviceData, data = { historyData: [], realData: [], xAxis: [] } } =
    useRequest(
      async (params) => {
        const res = await Device.getDynamicRoomDeviceDataApi(params)
        if (res.code === 200) {
          const xAxis: string[] = []
          const hisArr = Object.values(res.data.his ?? {})
          const historyData = hisArr.map((item) => {
            return {
              value: item.map((o) => +o.collectData),
              name: item[0]?.dataItemName,
            }
          })
          hisArr[0]?.forEach((item) => xAxis.push(item.collectTime))
          const realData = res.data.real ?? []
          console.log(historyData)
          return { historyData, realData, xAxis }
        }
      },
      { manual: true },
    )

  return {
    getDynamicRoomDeviceData,
    data,
  }
}

export function useDynamicAirCtrlApi() {
  const controlDynamicAir = useRequest(
    async (params: Device.ReqCtrlDynamicAir, onSuccess?: VoidFunction) => {
      const res = await Device.controlDynamicAirApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const settingDynamicAir = useRequest(
    async (params: Device.ReqCtrlDynamicAir, onSuccess?: VoidFunction) => {
      const res = await Device.settingDynamicAirApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return { controlDynamicAir, settingDynamicAir }
}
