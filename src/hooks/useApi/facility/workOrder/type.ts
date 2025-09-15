/*
 * @Author: linqibin
 * @Date: 2023-07-05 09:53:37
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-06 16:00:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { WorkOrderType } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useWorkOrderTypeList() {
  const [workOrderTypeList, setWorkOrderTypeList] = useState<WorkOrderType.ResWorkOrderType[]>([])
  /** 查询工单类型 */
  const getWorkOrderTypeList = useCallback(async () => {
    try {
      const res = await WorkOrderType.getWorkOrderTypeListApi()
      const { code, data } = res
      if (code === 200) {
        setWorkOrderTypeList(data ?? [])
      }
    } catch (error) {}
  }, [])

  useEffect(() => {
    getWorkOrderTypeList()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    workOrderTypeList,
    getWorkOrderTypeList,
  }
}

export function useWorkOrderTypeApi() {
  const [workOrderTypePages, setWorkOrderTypePages] = useState<
    WorkOrderType.ResWorkOrderTypePages[]
  >([])
  const [total, setTotal] = useState(0)
  /** 分页查询 */
  const { run: getWorkOrderTypePages, loading } = useRequest(async (params: WorkOrderType.ReqWorkOrderTypePages) => {
    try {
      const res = await WorkOrderType.getWorkOrderTypePagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderTypePages(data.data ?? [])
        setTotal(data.total ?? 0)
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增工单类型 */
  const addWorkOrderType = useRequest(
    async (params: WorkOrderType.ReqAddWorkOrderType, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderType.addWorkOrderTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    { manual: true }
  )
  /** 编辑工单类型 */
  const updateWorkOrderType = useRequest(
    async (params: WorkOrderType.ReqUpdateWorkOrderType, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderType.updateWorkOrderTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    { manual: true }
  )
  /** 删除工单类型 */
  const deleteWorkOrderType = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderType.deleteWorkOrderTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    [],
  )
  /** 工单类型启用/禁用 */
  const activeWorkOrderType = useRequest(
    async (params: WorkOrderType.ReqActiveWorkOrderType, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderType.activeWorkOrderTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    { manual: true }
  )

  return {
    total,
    loading,
    workOrderTypePages,
    getWorkOrderTypePages,
    addWorkOrderType,
    updateWorkOrderType,
    deleteWorkOrderType,
    activeWorkOrderType,
  }
}
