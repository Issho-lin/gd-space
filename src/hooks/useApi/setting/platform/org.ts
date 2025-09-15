/*
 * @Author: linqibin
 * @Date: 2021-12-02 11:38:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-11 10:20:12
 * @Description: 组织机构api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Org } from '@/api/setting'
import { buildOrgTree } from '@/utils/format'
import { useRequest } from 'ahooks'

export function useOrgApi() {
  const [orgList, setOrgList] = useState<Org.ListType[]>([])
  const [total, setTotal] = useState(0)
  const [orgTree, setOrgTree] = useState<any[]>([])

  const { run: fetchOrgList, loading } = useRequest(
    async (params: Org.FetchListParams) => {
      try {
        const res = await Org.fetchOrgListApi(params)
        const { code, data } = res
        if (code === 200) {
          setOrgList(
            data.data.map((item) => ({
              ...item,
              key: item.orgId,
            })),
          )
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { run: dispatchAddOrUpdateOrg, loading: confirmLoading } = useRequest(
    async (params: Org.AddOrUpdateParams, config?: { onSuccess: () => void }) => {
      try {
        let dispatch = Org.dispatchAddOrgApi
        if (params.orgId) {
          dispatch = Org.dispatchUpdateOrgApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchInvokeOrg = useCallback(
    async (params: Org.InvokeParams, config?: { onSuccess: () => void }) => {
      try {
        const res = await Org.dispatchInvokeOrgApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const fetchOrgTree = useCallback(async () => {
    try {
      const res = await Org.fetchOrgTreeApi()
      const { code, data } = res
      if (code === 200) {
        setOrgTree(buildOrgTree(data))
      }
    } catch (err) {}
  }, [])

  return {
    orgList,
    total,
    fetchOrgList,
    orgTree,
    fetchOrgTree,
    dispatchAddOrUpdateOrg,
    dispatchInvokeOrg,
    confirmLoading,
    loading,
  }
}

export function useOrgInfo() {
  const { runAsync: getOrgInfo, data: orgInfo } = useRequest(
    async (params: { orgId: number }) => {
      const res = await Org.getOrgInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )
  return {
    getOrgInfo,
    orgInfo,
  }
}
