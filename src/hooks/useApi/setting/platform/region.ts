/*
 * @Author: linqibin
 * @Date: 2021-12-01 17:00:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 14:18:15
 * @Description: 区域数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Region } from '@/api/setting'
import { buildRegionTree } from '@/utils/format'
import { useRequest } from 'ahooks'

export function useRegionApi() {
  const [regionTree, setRegionTree] = useState<any[]>([])
  const [regionInvokeTree, setRegionInvokeTree] = useState([])
  const [provinceList, setProvinceList] = useState<any[]>([])
  const fetchRegionList = useCallback(async () => {
    try {
      const res = await Region.fetchRegionListApi()
      const nodes: any[] = []
      for (let i = 0; i < res.data.length; i++) {
        const { code, name, pcode, status } = res.data[i]
        nodes.push({
          id: +code,
          parentId: +pcode,
          title: name,
          key: +code,
          vale: +code,
          isLeaf: true,
          status,
        })
      }
      return nodes
    } catch (err) {}
  }, [])

  const { refreshAsync: fetchRegionTree, loading: regionTreeLoading } = useRequest(async () => {
    try {
      const res = await fetchRegionList()
      if (res) {
        const tree = buildRegionTree([...res])
        setRegionTree(tree)
        setProvinceList(
          tree.map((item: any) => ({
            ...item,
            children: null,
          })),
        )
        return tree
      }
    } catch (err) {}
  }, { manual: true })

  const fetchRegionInvokeTree = useCallback(async () => {
    try {
      const res = await fetchRegionList()
      if (res) {
        const invokeTree = buildRegionTree([...res], 1)
        setRegionInvokeTree(invokeTree)
      }
    } catch (err) {}
  }, [fetchRegionList])

  const dispatchInvokeRegion = useCallback(
    async (params: Region.InvokeParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Region.dispatchInvokeRegionApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    regionTree,
    regionInvokeTree,
    provinceList,
    fetchRegionList,
    fetchRegionTree,
    fetchRegionInvokeTree,
    dispatchInvokeRegion,
    regionTreeLoading
  }
}
