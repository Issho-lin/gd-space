/*
 * @Author: linqibin
 * @Date: 2022-04-29 10:12:46
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-10 15:14:18
 * @Description: 智楼控配置api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BuildingConfig } from '@/api/community'
import { useCallback, useState } from 'react'

// 厂商配置
export function useBuildingSupplierApi() {
  const [supplierList, setSupplierList] = useState<BuildingConfig.SupplierListType[]>([])
  const [total, setTotal] = useState(0)
  // 条件查询
  const fetchBuildingSuppiler = useCallback(async (params: BuildingConfig.FetchSuppilerParams) => {
    try {
      const res = await BuildingConfig.fetchBuildingSuppilerApi(params)
      const { code, data } = res
      if (code === 200) {
        setSupplierList(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, [])
  // 新增
  const dispatchAddOrEditBuildingSupplier = useCallback(
    async (params: BuildingConfig.AddOrEditSupplierParams, onSuccess?: () => void) => {
      try {
        let dispatch = BuildingConfig.addBuildingSupplierApi
        if (params.id) {
          dispatch = BuildingConfig.editBuildingSupplierApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 删除
  const dispatchDeleteBuildingSupplier = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await BuildingConfig.deleteBuildingSupplierApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  //   初始化
  const dispatchInitBuildingSupplier = useCallback(
    async (params: BuildingConfig.InitSupplierParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingConfig.initBuildingSupplierApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 是否显示
  const dispatchUpdateBuildingSupplierShow = useCallback(
    async (params: BuildingConfig.UpdateShowParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingConfig.updateBuildingSupplierShowApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    fetchBuildingSuppiler,
    supplierList,
    total,
    dispatchAddOrEditBuildingSupplier,
    dispatchDeleteBuildingSupplier,
    dispatchInitBuildingSupplier,
    dispatchUpdateBuildingSupplierShow,
  }
}

// 设备监控数据
export function useBuildingDataItemApi() {
  const [dataItemList, setDataItemList] = useState<BuildingConfig.DeviceDataItemType[]>([])
  const [total, setTotal] = useState(0)
  // 分页查询
  const fetchBuildingDeviceDataItem = useCallback(
    async (params: BuildingConfig.FetchDataItemParams) => {
      try {
        const res = await BuildingConfig.fetchBuildingDeviceDataItemApi(params)
        const { code, data } = res
        if (code === 200) {
          setDataItemList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    [],
  )
  // 显示/隐藏
  const dispatchUpdateBuildingDeviceDataItem = useCallback(
    async (params: BuildingConfig.UpdateDataItemParams, onSuccess?: () => void) => {
      try {
        const res = await BuildingConfig.updateBuildingDeviceDataItemApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dataItemList,
    total,
    fetchBuildingDeviceDataItem,
    dispatchUpdateBuildingDeviceDataItem,
  }
}

export function useBuildingShowManufactureApi() {
  const [projectOptions, setProjectOptions] = useState<OptionsType[]>([])
  const fetchShowManufacture = useCallback(async () => {
    try {
      const res = await BuildingConfig.fetchManufactureByIsShowApi()
      console.log(res)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setProjectOptions(
          data.map((item) => ({
            value: item.projectId,
            label: item.projectName,
          })),
        )
      }
    } catch (err) {}
  }, [])
  return {
    fetchShowManufacture,
    projectOptions,
  }
}
