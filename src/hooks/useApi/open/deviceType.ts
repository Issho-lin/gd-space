import { DeviceType } from '@/api/open'
import { useRequest } from 'ahooks'
import type { DataNode } from 'antd/lib/tree'
import { useCallback, useEffect, useMemo, useState } from 'react'

export function useDeviceTypeApi() {
  const [total, setTotal] = useState(0)
  const [deviceTypePages, setDeviceTypePages] = useState<DeviceType.ResDeviceTypePages[]>([])
  /** 分页查询设备类型 */
  const { run: getDeviceTypePages, loading } = useRequest(
    async (params: DeviceType.ReqDeviceTypePages) => {
      try {
        const res = await DeviceType.getDeviceTypePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceTypePages(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 新增设备类型 */
  const { run: addDeviceType, loading: addLoading } = useRequest(
    async (params: DeviceType.ReqAddDeviceType, onSuccess?: VoidFunction) => {
      try {
        const res = await DeviceType.addDeviceTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 编辑设备类型 */
  const { run: updateDeviceType, loading: updateLoading } = useRequest(
    async (params: DeviceType.ReqUpdateDeviceType, onSuccess?: VoidFunction) => {
      try {
        const res = await DeviceType.updateDeviceTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 启用/禁用设备类型 */
  const activatedDeviceType = useCallback(
    async (params: DeviceType.ReqActivatedDeviceType, onSuccess?: VoidFunction) => {
      try {
        const res = await DeviceType.activatedDeviceTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 删除设备类型 */
  const deleteDeviceType = useCallback(
    async (params: DeviceType.ReqDeleteDeviceType, onSuccess?: VoidFunction) => {
      try {
        const res = await DeviceType.deleteDeviceTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    deviceTypePages,
    getDeviceTypePages,
    addDeviceType,
    updateDeviceType,
    activatedDeviceType,
    deleteDeviceType,
    loading,
    addLoading,
    updateLoading,
  }
}

export function useDeviceTypeList(params?: DeviceType.ReqDeviceTypeList) {
  const [deviceTypeList, setDeviceTypeList] = useState<DeviceType.ResDeviceTypeList[]>([])
  const getDeviceTypeList = useCallback(async (p: DeviceType.ReqDeviceTypeList) => {
    try {
      const res = await DeviceType.getDeviceTypeListApi(p)
      const { code, data } = res
      if (code === 200) {
        setDeviceTypeList(data)
      }
    } catch (error) {}
  }, [])

  useEffect(() => {
    if (params?.subCategoryId) {
      getDeviceTypeList(params)
    }
  }, [getDeviceTypeList, params])

  const deviceTypeOptions = useMemo<OptionsType<DeviceType.ResDeviceTypeList>[]>(() => {
    return deviceTypeList.map((item) => ({
      label: item.typeName,
      value: item.typeCode,
      extra: item,
    }))
  }, [deviceTypeList])

  return {
    deviceTypeList,
    getDeviceTypeList,
    deviceTypeOptions,
  }
}

export function useDeviceTypeTree() {
  const [deviceTypeTree, setDeviceTypeTree] = useState<DataNode[]>([])
  const getDeviceTypeTree = useCallback(async (params: DeviceType.ReqDeviceTypeList) => {
    try {
      const res = await DeviceType.getDeviceTypeTreeApi(params)
      const { code, data } = res
      if (code === 200 && data) {
        setDeviceTypeTree([
          {
            title: data.subCategoryName,
            key: 0,
            isLeaf: !data.children?.length,
            children: data.children?.map((item) => ({
              title: item.typeName,
              key: item.typeCode,
              isLeaf: true,
            })),
          },
        ])
      }
    } catch (error) {}
  }, [])

  return {
    deviceTypeTree,
    getDeviceTypeTree,
  }
}

export function useDeviceTypeListByProduct() {
  const {
    run: getDeviceTypeListByProduct,
    loading,
    data: deviceTypeList = [],
  } = useRequest(
    async (params: { productId: string }) => {
      const res = await DeviceType.getDeviceTypeListByProductApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const deviceTypeOpts = useMemo(() => {
    return deviceTypeList.map((item) => ({
      label: item.typeName,
      value: item.typeCode,
      extra: item,
    }))
  }, [deviceTypeList])

  return {
    getDeviceTypeListByProduct,
    loading,
    deviceTypeList,
    deviceTypeOpts,
  }
}
