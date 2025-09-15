/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: pengli
 * @LastEditTime: 2023-07-18 16:11:17
 * @Description: 巡检项
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { MaintenanceType } from '@/api/facility'
import { useRequest } from 'ahooks'

/**保养管理 基础配置 处理人API */
export function useMaintenanceHandlerApi() {
  const [total, setTotal] = useState<number>(0)
  const [handlerPages, setHandlerPages] = useState<MaintenanceType.ResHandlerPagesList[]>([])
  // 分页查询 处理人配置
  const { run: fetchMaintenanceHandlerPages, loading } = useRequest(
    async (params: MaintenanceType.ReqHandlerPagesParams) => {
      try {
        const res = await MaintenanceType.fetchMaintenanceHandlerPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setHandlerPages(data.data ?? [])
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 创建OR编辑 处理人配置
  const createOrUpdateHandlerApi = useRequest(
    async (params: MaintenanceType.ReqCreateOrUpdateHandlerParams, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceType.createOrUpdateHandlerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return { createOrUpdateHandlerApi, fetchMaintenanceHandlerPages, handlerPages, total, loading }
}
// 保养管理（关闭类型、巡检项类型）
export function useMaintenanceTypeApi() {
  const [total, setTotal] = useState<number>(0)
  const [typePages, setTypePages] = useState<MaintenanceType.ReqTypePagesList[]>([])
  /** Query 巡检类型 分页 */
  const { run: fetchMaintenanceTypePages, loading } = useRequest(
    async (params: MaintenanceType.ReqTypePagesParams) => {
      try {
        const res = await MaintenanceType.fetchMaintenanceTypePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setTypePages(data.data ?? [])
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 创建OR编辑 巡检类型 分页 */
  const createOrUpdateTypeApi = useRequest(
    async (params: MaintenanceType.ReqTypeParams, onSuccess?: VoidFunction) => {
      try {
        const res = await MaintenanceType.createOrUpdateTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 巡检类型 */
  const deleteTypeApi = useCallback(async (params: { id: number }, onSuccess?: VoidFunction) => {
    try {
      const res = await MaintenanceType.deleteTypeApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  return { fetchMaintenanceTypePages, createOrUpdateTypeApi, deleteTypeApi, typePages, total, loading }
}
