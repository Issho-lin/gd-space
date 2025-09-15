import { Device } from '@/api/gdcenter'
import { message } from 'antd'
import { useCallback, useState } from 'react'

export function useDeviceListApi() {
  const [productOpt, setProductOpt] = useState<OptionsType[]>([])
  const fetchProductList = useCallback(async () => {
    try {
      const res = await Device.fetchProductListApi()
      const { code, data } = res
      if (code === 200) {
        setProductOpt(
          data.map((item) => ({
            value: item.productId,
            label: item.productName,
            code: item.productCode,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [deviceList, setDeviceList] = useState<Device.DevicePageType[]>([])
  const [total, setTotal] = useState(0)
  const fetchDeviceList = useCallback(async (params: Device.DevicePageParams) => {
    try {
      const res = await Device.fetchDevicePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setDeviceList(data.data)
      }
    } catch (error) {}
  }, [])

  const [deviceStatis, setDeviceStatis] = useState<
    {
      label: string
      value: string
    }[]
  >([
    {
      label: '设备总数',
      value: '--',
    },
    {
      label: '在线总数',
      value: '--',
    },
    {
      label: '离线总数',
      value: '--',
    },
    {
      label: '告警设备总数',
      value: '--',
    },
  ])
  const fetchDeviceStatis = useCallback(async (params?: { productCode?: string }) => {
    try {
      const res = await Device.fetchDeviceStatisApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceStatis([
          {
            label: '设备总数',
            value: data.total.toLocaleString(),
          },
          {
            label: '在线总数',
            value: data.onLine.toLocaleString(),
          },
          {
            label: '离线总数',
            value: data.offLine.toLocaleString(),
          },
          {
            label: '告警设备总数',
            value: data.alarmCount.toLocaleString(),
          },
        ])
      }
    } catch (error) {}
  }, [])

  const [deviceData, setDeviceData] = useState<Device.DeviceDataType>()
  const fetchDeviceData = useCallback(async (params: { deviceCode: string }) => {
    try {
      const res = await Device.fetchDeviceDataApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceData(data)
        return data
      } else {
        message.info('暂时没有查找到相关数据')
      }
    } catch (error) {}
  }, [])

  const dispatchRefresh = useCallback(async (onSuccess?: VoidFunction) => {
    try {
      const res = await Device.refreshDeviceInfoApi()
      if (res.code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  const [deviceMatter, setDeviceMatter] = useState<Device.DeviceMatterType>()
  const fetchDeviceMatter = useCallback(async (params: { deviceId: string }) => {
    try {
      const res = await Device.fetchDeviceMatterApi(params)
      if (res.code === 200) {
        console.log(res.data)
        setDeviceMatter(res.data)
        return res.data
      } else {
        message.info('暂时没有查找到相关数据')
      }
    } catch (error) {}
  }, [])
  return {
    productOpt,
    fetchProductList,
    total,
    deviceList,
    fetchDeviceList,
    deviceStatis,
    fetchDeviceStatis,
    deviceData,
    fetchDeviceData,
    dispatchRefresh,
    fetchDeviceMatter,
    deviceMatter,
  }
}
