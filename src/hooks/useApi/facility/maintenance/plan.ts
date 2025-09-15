/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 10:51:05
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { MaintenancePlan } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useMaintenancePlanApi() {
  const [total, setTotal] = useState<number>(0)
  const [maintenancePlanPages, setMaintenancePlanPages] = useState<MaintenancePlan.ResPageList[]>(
    [],
  )
  const [maintenancePlanDetail, setMaintenancePlanDetail] = useState<MaintenancePlan.ResQueryList>()
  /** 分页 */
  const { run: fetchMaintenancePlanPages, loading } = useRequest(async (params: MaintenancePlan.ReqPageParams) => {
    try {
      const res: any = await MaintenancePlan.fetchMaintenancePlanPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setMaintenancePlanPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增 */
  const dispatchAddMaintenancePlan = useRequest(
    async (params: MaintenancePlan.ReqAddOrEditParams, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenancePlan.addMaintenancePlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑 */
  const dispatchEditMaintenancePlan = useRequest(
    async (params: MaintenancePlan.ReqAddOrEditParams, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenancePlan.editMaintenancePlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispathcDeleteMaintenancePlan = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenancePlan.deleteMaintenancePlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 查询 */
  const queryMaintenancePlan = useCallback(
    async (params: { id: number }, onSuccess?: (data: MaintenancePlan.ResQueryList) => void) => {
      try {
        const res: any = await MaintenancePlan.queryMaintenancePlanApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaintenancePlanDetail(data)
          onSuccess?.(data)
        }
      } catch (error) {}
    },
    [],
  )
  /** 更新 */
  const dispathcUpdateMaintenancePlan = useRequest(
    async (params: { id: number; status: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenancePlan.updateMaintenancePlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 查询资产 */
  const [assetList, setAssetList] = useState<number[]>([])
  const queryAssetMaintenancePlan = useCallback(
    async (params: { projectId: number; period: 1 | 2 | 3 | 4 | 5 }) => {
      try {
        const res: any = await MaintenancePlan.queryAssetMaintenancePlanApi(params)
        const { code, data } = res
        if (code === 200) {
          setAssetList(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    loading,
    assetList,
    maintenancePlanPages,
    maintenancePlanDetail,
    queryMaintenancePlan,
    fetchMaintenancePlanPages,
    dispatchEditMaintenancePlan,
    dispatchAddMaintenancePlan,
    dispathcDeleteMaintenancePlan,
    dispathcUpdateMaintenancePlan,
    queryAssetMaintenancePlan,
  }
}
