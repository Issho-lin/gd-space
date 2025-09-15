import { LightingDevice } from '@/api/lighting'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useCallback, useMemo, useState } from 'react'

export function useLightingDeviceApi() {
  const [total, setTotal] = useState(0)
  const [lightingDevicePages, setLightingDevicePages] = useState<
    LightingDevice.ResLightingDevice[]
  >([])
  /** 查询照明设备-分页 */
  const { run: fetchLightingDevicePages, loading } = useRequest(
    async (params: LightingDevice.ReqLightingDevicePage) => {
      try {
        const res = await LightingDevice.fetchLightingDevicePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setLightingDevicePages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [lightingDeviceStatis, setLightingDeviceStatis] =
    useState<LightingDevice.ResLightingDeviceStatistics>()
  //   统计数据
  const statistics = useMemo(() => {
    const { totalCount, onlineCount, offlineCount, notActiveCount } = lightingDeviceStatis || {}
    return [
      { label: '设备总数', value: totalCount ?? 0 },
      { label: '当前在线', value: onlineCount ?? 0 },
      { label: '离线设备', value: offlineCount ?? 0 },
      { label: '未激活设备', value: notActiveCount ?? 0 },
    ]
  }, [lightingDeviceStatis])
  /** 设备统计 */
  const { run: fetchLightingDeviceStatistics, loading: statLoading } = useRequest(async () => {
    try {
      const res = await LightingDevice.fetchLightingDeviceStatisticsApi()
      const { code, data } = res
      if (code === 200) {
        setLightingDeviceStatis(data)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    total,
    loading,
    lightingDevicePages,
    fetchLightingDevicePages,
    fetchLightingDeviceStatistics,
    lightingDeviceStatis,
    statistics,
    statLoading
  }
}

export function useDeviceControlApi() {
  /** 控制灯具开关 */
  const dispatchCtrlLightSwitch = useRequest(
    async (params: LightingDevice.ReqLightSwitch, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.controlLightSwitchApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 控制灯具亮度 */
  const dispatchCtrlLightBrightness = useCallback(
    async (params: LightingDevice.ReqLightBrightness, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.controlLightBrightnessApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    [],
  )
  /** 控制网关开关 */
  const dispatchCtrlGatewaySwitch = useRequest(
    async (params: LightingDevice.ReqGatewaySwitch, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.controlGatewaySwitchApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 控制网关下灯光亮度 */
  const dispatchCtrlGatewayLight = useCallback(
    async (params: LightingDevice.ReqGatewayLight, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.controlGatewayLightApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 重启网关 */
  const dispatchRestartGateway = useRequest(
    async (params: LightingDevice.ReqGatewayRestart, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.restartGatewayApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 同步设备状态 */
  const dispatchSyncDeviceStatus = useRequest(
    async (params: LightingDevice.ReqByDeviceId, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingDevice.syncDeviceStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    dispatchCtrlLightSwitch,
    dispatchCtrlLightBrightness,
    dispatchCtrlGatewaySwitch,
    dispatchCtrlGatewayLight,
    dispatchRestartGateway,
    dispatchSyncDeviceStatus,
  }
}

export function useElectricityMeterApi() {
  const [electricityHistory, setElectricityHistory] = useState<
    LightingDevice.ResElectricityMeter[]
  >([])
  const [total, setTotal] = useState(0)
  /** 查询电表历史记录 */
  const { run: fetchElectricityMeterHistory, loading } = useRequest(
    async (params: LightingDevice.ReqElectricityMeterHistory & PageType) => {
      try {
        const res = await LightingDevice.fetchElectricityMeterHistoryApi(params)
        const { code, data } = res
        if (code === 200) {
          setElectricityHistory(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 导出电表记录 */
  const exportElectricityMeterHistory = useRequest(
    async (params: LightingDevice.ReqElectricityMeterHistory) => {
      try {
        const res = await (<any>LightingDevice.exportElectricityMeterHistoryApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [electricityMeter, setElectricityMeter] = useState<LightingDevice.ResElectricityMeter>()

  /** 电表查询实时数据 */
  const fetchElectricityMeterInfo = useCallback(async (params: LightingDevice.ReqByDeviceId) => {
    try {
      const res = await LightingDevice.fetchElectricityMeterApi(params)
      const { code, data } = res
      if (code === 200) {
        setElectricityMeter(data)
      }
    } catch (error) {}
  }, [])

  return {
    fetchElectricityMeterHistory,
    electricityHistory,
    total,
    loading,
    exportElectricityMeterHistory,
    fetchElectricityMeterInfo,
    electricityMeter,
  }
}

export function useLightingProduct() {
  const [lightingProduct, setLightingProduct] = useState<
    OptionsType<LightingDevice.ResLightingProduct>[]
  >([])
  const fetchLightingProduct = useCallback(async () => {
    try {
      const res = await LightingDevice.fetchLightingProductApi()
      const { code, data } = res
      if (code === 200) {
        setLightingProduct(
          data.map((item) => ({
            label: item.productName,
            value: item.productId,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    fetchLightingProduct,
    lightingProduct,
  }
}
