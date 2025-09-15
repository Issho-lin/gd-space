/*
 * @Author: linqibin
 * @Date: 2022-05-17 16:11:57
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-21 17:24:28
 * @Description: 楼控设备api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BuildingDevice } from '@/api/community'
import { useCallback, useState } from 'react'

// 设备管理
export function useBuildingDeviceApi() {
  const [deviceList, setDeviceList] = useState<BuildingDevice.DeviceListType[]>([])
  const [total, setTotal] = useState(0)
  const [deviceAll, setDeviceAll] = useState<BuildingDevice.DeviceAllType[]>([])
  // 设备列表-分页查询
  const fetchBuildingDeviceList = useCallback(
    async (params: BuildingDevice.FetchDeviceListParams) => {
      try {
        const res = await BuildingDevice.fetchBuildingDeviceListApi(params)
        const { code, data } = res
        if (code) {
          setDeviceList(
            data.data.map((item) => ({
              ...item,
              bindStatus: item.spaceName ? 1 : 0,
            })),
          )
          setTotal(data.total)
        }
      } catch (err) {}
    },
    [],
  )
  // 收藏设备
  const dispatchAddCollectBuildingDevice = useCallback(
    async (params: BuildingDevice.CollectDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.addCollectBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 取消收藏
  const dispatchCancelCollectBuildingDevice = useCallback(
    async (params: BuildingDevice.CollectDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.cancelCollectBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 删除设备
  const dispatchDeleteBuildingDevice = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.deleteBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 编辑设备
  const dispatchEditBuildingDevice = useCallback(
    async (params: BuildingDevice.EditDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.editBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 绑定设备
  const dispatchBindBuildingDevice = useCallback(
    async (params: BuildingDevice.BindDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.bindBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 解绑设备
  const dispatchReleaseBuildingDevice = useCallback(
    async (params: BuildingDevice.ReleaseDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.releaseBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 修改设备绑定信息
  const dispatchUpdateBuildingDeviceSpace = useCallback(
    async (params: BuildingDevice.EditDeviceSpaceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.editBuildingDeviceSpaceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 设备报修
  const dispatchAddBuildingDeviceRepairRecord = useCallback(
    async (params: BuildingDevice.SaveRepairRecordParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.saveBuildingDeviceRepairRecordApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 获取楼控设备列表
  const fetchBuildingDeviceAll = useCallback(
    async (params: BuildingDevice.FetchDeviceAllParams) => {
      try {
        const res = await BuildingDevice.fetchBuildingDevieceAllApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceAll(data)
        }
      } catch (err) {}
    },
    [],
  )
  // 新增设备
  const dispatchAddBuildingDevice = useCallback(
    async (params: BuildingDevice.AddDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.addBuildingDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    fetchBuildingDeviceList,
    deviceList,
    setDeviceList,
    total,
    setTotal,
    dispatchAddCollectBuildingDevice,
    dispatchCancelCollectBuildingDevice,
    dispatchDeleteBuildingDevice,
    dispatchBindBuildingDevice,
    dispatchReleaseBuildingDevice,
    dispatchAddBuildingDeviceRepairRecord,
    dispatchEditBuildingDevice,
    dispatchUpdateBuildingDeviceSpace,
    fetchBuildingDeviceAll,
    deviceAll,
    dispatchAddBuildingDevice,
  }
}

// 设备类型管理
export function useBuildingDeviceParamApi() {
  //   查询设备分类
  const fetchBuildingDeviceParam = useCallback(
    async (params: BuildingDevice.FetchDeviceTypeParams) => {
      try {
        const res = await BuildingDevice.fetchBuildingDeviceParamApi(params)
        const { code, data } = res
        if (code === 200) {
          console.log(data)
          return data
        }
      } catch (err) {}
    },
    [],
  )
  //   新增设备分类
  const dispatchAddBuildingDeviceParam = useCallback(
    async (params: BuildingDevice.AddDeviceTypeParams, onSuccess?: (data: number) => void) => {
      try {
        const res = await BuildingDevice.addBuildingDeviceParamApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (err) {}
    },
    [],
  )
  //   编辑设备分类
  const dispatchUpdateBuildingDeviceParam = useCallback(
    async (params: BuildingDevice.UpdateDeviceTypeParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.updateBuildingDeviceParamApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  //   删除设备分类
  const dispatchDeleteBuildingDeviceParam = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.deleteBuildingDeviceParamApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    fetchBuildingDeviceParam,
    dispatchAddBuildingDeviceParam,
    dispatchUpdateBuildingDeviceParam,
    dispatchDeleteBuildingDeviceParam,
  }
}

// 设备房管理
export function useBuildingDeviceHouseApi() {
  //   查询设备房
  const fetchBuildingDeviceHouse = useCallback(
    async (params: BuildingDevice.FetchDeviceHouseParams) => {
      try {
        const res = await BuildingDevice.fetchBuildingDeviceHouseApi(params)
        const { code, data } = res
        if (code === 200) {
          console.log(data)
          return data
        }
      } catch (err) {}
    },
    [],
  )
  //   新增设备房
  const dispatchAddBuildingDeviceHouse = useCallback(
    async (params: BuildingDevice.AddDeviceHouseParams, onSuccess?: (data: number) => void) => {
      try {
        const res = await BuildingDevice.addBuildingDeviceHouseApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
        }
      } catch (err) {}
    },
    [],
  )
  //   编辑设备房
  const dispatchUpdateBuildingDeviceHouse = useCallback(
    async (params: BuildingDevice.UpdateDeviceHouseParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.updateBuildingDeviceHouseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  //   删除设备房
  const dispatchDeleteBuildingDeviceHouse = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await BuildingDevice.deleteBuildingDeviceHouseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    fetchBuildingDeviceHouse,
    dispatchAddBuildingDeviceHouse,
    dispatchUpdateBuildingDeviceHouse,
    dispatchDeleteBuildingDeviceHouse,
  }
}
