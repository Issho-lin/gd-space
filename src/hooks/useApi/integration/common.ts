/*
 * @Author: linqibin
 * @Date: 2023-02-08 09:26:05
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-16 10:53:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Common } from '@/api/integration'

export type AreaTreeType = {
  title: string
  key: string
  dataId: number
  dataType?: string
  projectId: number
  children: AreaTreeType[]
}

function reconcile(data: Common.ProBuildTreeType[], level = 1): AreaTreeType[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    title: item.dataName,
    key: `${item.dataType}-${item.dataId}`,
    dataId: item.dataId,
    dataType: item.dataType,
    projectId: item.projectId,
    className: `level-${level}`,
    children: reconcile(item.child, level + 1),
  }))
}

export function useProBuildTreeApi() {
  const [proBuildTree, setProBuildTree] = useState<AreaTreeType[]>([])
  const fetchProBuildTree = useCallback(
    async (params?: { projectId?: number; hasFloor?: boolean }) => {
      try {
        const res = await Common.fetchProBuildTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          setProBuildTree(reconcile(data))
        }
      } catch (error) {}
    },
    [],
  )
  return {
    proBuildTree,
    fetchProBuildTree,
  }
}
export function useBuildDeviceApi() {
  const [total, setTotal] = useState(0)
  const [buildDevList, setBuildDevList] = useState<Common.BuildDevListType[]>([])
  /** 楼栋关联设备分页查询 */
  const fetchBuildDeviceList = useCallback(async (params: Common.FetchBuildDevListParams) => {
    try {
      const res = await Common.fetchBuildDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setBuildDevList(data?.data || [])
      }
    } catch (error) {}
  }, [])

  const [bindedDevIds, setBindedDevIds] = useState<number[]>([])
  /** 楼栋已绑定设备主键Id */
  const fetchBindedDevIds = useCallback(async (params: Common.FetchBindedDevParams) => {
    try {
      const res = await Common.fetchBindedDevIdsApi(params)
      const { code, data } = res
      if (code === 200) {
        setBindedDevIds(data)
      }
    } catch (error) {}
  }, [])

  /** 楼栋关联设备保存 */
  const dispatchAddBindedDevice = useCallback(
    async (params: Common.AddBuildedDevParams, onSuccess?: () => void) => {
      try {
        const res = await Common.addBindedDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    buildDevList,
    fetchBuildDeviceList,
    bindedDevIds,
    fetchBindedDevIds,
    dispatchAddBindedDevice,
  }
}
