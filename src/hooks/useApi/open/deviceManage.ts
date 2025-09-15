/*
 * @Author: linqibin
 * @Date: 2022-01-05 19:02:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-05 10:51:01
 * @Description: 开放平台设备管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceManage } from '@/api/open'
import type { DataNode } from 'antd/lib/tree'
import { Scene } from '@/api/operate'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { message } from 'antd'
import { useCallback, useState } from 'react'
export function useDeviceManageApi() {
  const [deviceStatis, setDeviceStatis] = useState<DeviceManage.DeviceStatisType>({
    total: 0,
    notActive: 0,
    onLine: 0,
    offLine: 0,
  })
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<DeviceManage.ListType[]>([])
  const [deviceInfo, setDeviceInfo] = useState<DeviceManage.DeviceInfoType[]>()

  const { runAsync: fetchDeviceList, loading } = useRequest(
    async (params: any) => {
      try {
        const res = await DeviceManage.fetchDeviceListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(
            data.data.map((item) => ({
              ...item,
              key: item.deviceId,
            })),
          )
          return data.data
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { runAsync: dispatchAddOrUpdateDevice, loading: confirmLoading } = useRequest(
    async (params: DeviceManage.AddOrUpdateDeviceParams, onSuccess?: () => void) => {
      try {
        let dispatch = DeviceManage.addDeviceApi
        if (params.id) {
          dispatch = DeviceManage.updateDeviceApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteDevice = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await DeviceManage.deleteDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const fetchDeviceStatistic = useCallback(async () => {
    try {
      const res = await DeviceManage.fetchDeviceStatisticApi()
      const { code, data } = res
      if (code === 200) {
        setDeviceStatis(data)
      }
    } catch (err) {}
  }, [])
  const fetchDeviceInfo = useCallback(async (params: { id: number }) => {
    try {
      const res = await DeviceManage.fetchDeviceInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceInfo(data)
      }
    } catch (err) {}
  }, [])

  const downloadDeviceTemplate = useCallback(async () => {
    try {
      const res = await DeviceManage.downloadDeviceTemplateApi()
      if (res) {
        downloadExcel(res as any)
      }
    } catch (error) {}
  }, [])

  const importDevice = useCallback(
    async (params: DeviceManage.ReqImportDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await DeviceManage.importDeviceApi(params)
        if (res.data instanceof Blob) {
          message.warning('导入出错，详情请看错误信息文件')
          downloadExcel(res as any)
        }
        onSuccess?.()
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    deviceList,
    fetchDeviceList,
    dispatchAddOrUpdateDevice,
    dispatchDeleteDevice,
    deviceStatis,
    fetchDeviceStatistic,
    deviceInfo,
    fetchDeviceInfo,
    downloadDeviceTemplate,
    importDevice,
    loading,
    confirmLoading,
  }
}

export function useFetchDeviceByProductApi() {
  const [deviceList, setDeviceList] = useState<DeviceManage.ListType[]>([])
  const fetchDeviceByProductId = useCallback(async (params: { productId: number }) => {
    try {
      const res = await DeviceManage.fetchDeviceByProductIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(
          data.map((item) => ({
            ...item,
            key: item.deviceId,
          })),
        )
      }
    } catch (err) {}
  }, [])
  return {
    deviceList,
    fetchDeviceByProductId,
  }
}

export function useDispatchDebugDeviceApi() {
  const [requestLog, setRequestLog] = useState<DeviceManage.DebugRequestLogType[]>([])
  const { runAsync: dispatchDebugDevice, loading } = useRequest(
    async (params: DeviceManage.DebugDeviceParams) => {
      try {
        const res = await DeviceManage.debugDeviceApi(params)
        const { code, data } = res
        if (code === 200) {
          setRequestLog(
            data.map((item, index) => ({
              ...item,
              key: index,
              direction: '云平台到设备',
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    requestLog,
    setRequestLog,
    dispatchDebugDevice,
    loading,
  }
}

export function useIoTDevice() {
  const [IoTDeviceList, setIoTDeviceList] = useState<OptionsType[]>([])
  const fetchIoTDeviceList = useCallback(async (params: DeviceManage.ReqIoTDevice) => {
    try {
      const res = await DeviceManage.fetchIoTDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setIoTDeviceList(
          data?.map((item) => ({
            label: item.deviceName,
            value: item.deviceId,
            code: item.deviceCode,
            extra: item,
          })) ?? [],
        )
      }
    } catch (err) {}
  }, [])

  return {
    IoTDeviceList,
    fetchIoTDeviceList,
  }
}
export function useBindDeviceApi() {
  const {
    run: queryBindDevicePageApi,
    loading,
    data: { total: deviceTotal = 0, data: devicePages = [] } = {},
  } = useRequest(
    async (params: DeviceManage.ReqBindDevicePage) => {
      const res = await DeviceManage.fetchBindDevicePageApi(params)
      if (res.code === 200 && res.data) {
        return { total: res.data.total, data: res.data.data ?? [] }
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: delBindDeviceApi } = useRequest(
    async (params: DeviceManage.ReqBindDeviceDel, onSuccess?: VoidFunction) => {
      const res = await DeviceManage.fetchBindDeviceDelApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const { run: createBindDeviceApi, loading: createLoading } = useRequest(
    async (
      params: DeviceManage.ReqBindDeviceCreate[],
      deviceId?: string,
      onSuccess?: VoidFunction,
    ) => {
      const res = await DeviceManage.fetchBindDeviceCreateApi(params, deviceId)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  const { run: queryBindDeviceListApi, data: list = [] } = useRequest(
    async (params: DeviceManage.ReqBindDeviceList) => {
      const res = await DeviceManage.fetchBindDeviceListApi(params)
      if (res.code === 200 && res.data) {
        return res.data
      }
      return []
    },
    {
      manual: true,
    },
  )
  return {
    queryBindDevicePageApi,
    loading,
    deviceTotal,
    devicePages,
    delBindDeviceApi,
    createBindDeviceApi,
    createLoading,
    queryBindDeviceListApi,
    list,
  }
}
export function useCommonApi() {
  const [categoryTree, setCategoryTree] = useState<DataNode[]>([])
  const fetchCategoryTree = useCallback(async (params?: { projectId: number }) => {
    try {
      const res = await Scene.fetchProductTreeApi(params)
      const { code, data } = res
      if (code === 200 && Array.isArray(data)) {
        setCategoryTree([
          {
            key: 'all',
            title: '全部',
            children: data.map((item) => ({
              ...item,
              key: item.categoryId,
              title: item.categoryName,
              children: item.subCategoryList?.map((sub) => ({
                ...sub,
                key: sub.subCategoryId,
                title: sub.subCategoryName,
              })),
            })),
          },
        ])
      }
    } catch (error) {}
  }, [])
  return { fetchCategoryTree, categoryTree }
}

export function useFloorDeviceApi() {
  const { run: getDeviceListByFloor, data: deviceList } = useRequest(
    async (params: DeviceManage.ReqDeviceListByFloor) => {
      const res = await DeviceManage.getDeviceListByFloorApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({
          label: item.deviceName,
          value: item.deviceId,
          extra: item,
        }))
      }
      return []
    },
    { manual: true },
  )
  return { getDeviceListByFloor, deviceList }
}
