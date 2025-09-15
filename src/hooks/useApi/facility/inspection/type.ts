/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 10:28:07
 * @Description: 巡检基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { InspectionType } from '@/api/facility'
import { useRequest } from 'ahooks'

// 巡检处理人
export function useInspectionHandlerApi() {
  const [total, setTotal] = useState<number>(0)
  const [handlerPages, setHandlerPages] = useState<InspectionType.ResHandlerPagesList[]>([])
  /** Query 流程处理人 */
  const { run: fetchInspectionHandlerPages, loading } = useRequest(
    async (params: InspectionType.ReqHandlerPagesParams) => {
      try {
        const res = await InspectionType.fetchInspectionHandlerPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setHandlerPages(data.data ?? [])
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** CreateOrUpdate 流程处理人 */
  const createOrUpdateHandlerApi = useRequest(
    async (params: InspectionType.ReqCreateOrUpdateHandlerParams, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionType.createOrUpdateHandlerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** Delete 流程处理人 */
  const deleteHandlerApi = useCallback(async (params: { id: number }, onSuccess?: VoidFunction) => {
    try {
      const res = await InspectionType.deleteHandlerApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  return {
    total,
    loading,
    handlerPages,
    fetchInspectionHandlerPages,
    createOrUpdateHandlerApi,
    deleteHandlerApi,
  }
}
// 巡检类型（关闭类型、巡检项类型）
export function useInspectionTypeApi() {
  const [total, setTotal] = useState<number>(0)
  const [typePages, setTypePages] = useState<InspectionType.ReqTypePagesList[]>([])
  const [typeOptions, setTypeOptions] = useState<{ label: string; value: number }[]>([])
  /** Query 巡检类型 分页 */
  const { run: fetchInspectionTypePages, loading } = useRequest(
    async (params: InspectionType.ReqTypePagesParams) => {
      try {
        const res = await InspectionType.fetchInspectionTypePagesApi(params)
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
    async (params: InspectionType.ReqTypeParams, onSuccess?: VoidFunction) => {
      try {
        const res = await InspectionType.createOrUpdateTypeApi(params)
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
      const res = await InspectionType.deleteTypeApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])
  const queryTypeApi = useCallback(async (params: { bussType: 1 | 2; businessType: 1 | 2 }) => {
    try {
      const res = await InspectionType.queryTypeOptions(params)
      const { code, data } = res
      if (code === 200) {
        setTypeOptions(data?.map((item) => ({ label: item.typeName, value: item.id })))
      }
    } catch (error) {}
  }, [])
  return {
    loading,
    fetchInspectionTypePages,
    createOrUpdateTypeApi,
    deleteTypeApi,
    typePages,
    total,
    typeOptions,
    queryTypeApi,
  }
}
