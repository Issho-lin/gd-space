/*
 * @Author: linqibin
 * @Date: 2023-06-16 15:49:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 08:53:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetApproval } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAssetApprovalApi() {
  const [approvalPages, setApprovalPages] = useState<AssetApproval.ResApprovalPage[]>([])
  const [total, setTotal] = useState(0)
  /** 获取审批节点分页列表 */
  const { run: getApprovalPage, loading } = useRequest(async (params: AssetApproval.ReqApprovalPage) => {
    try {
      const res: any = await AssetApproval.getApprovalPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data?.total ?? 0)
        setApprovalPages(data?.records ?? [])
      }
    } catch (error) {}
  }, { manual: true })

  const [approvalNodes, setApprovalNodes] = useState<AssetApproval.ResApprovalNode[]>([])
  /** 获取审批节点 */
  const getApprovalNodes = useCallback(async () => {
    try {
      const res = await AssetApproval.getApprovalNodeApi()
      const { code, data } = res
      if (code === 200) {
        setApprovalNodes(data ?? [])
        return data
      }
    } catch (error) {}
  }, [])

  /** 资产审批 */
  const { runAsync: dispatchAssetApproval, loading: dispatchLoading } = useRequest(
    async (params: AssetApproval.ReqApproval, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetApproval.approvalApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    getApprovalPage,
    total,
    loading,
    approvalPages,
    getApprovalNodes,
    approvalNodes,
    dispatchAssetApproval,
    dispatchLoading
  }
}

export function useAssetApprovalDetail() {
  const [approvalDetail, setApprovalDetail] = useState<AssetApproval.ResApprovalDetail>()
  /** 获取审批详情 */
  const { run: getApprovalDetail, loading } = useRequest(async (params: AssetApproval.ReqApprovalDetail) => {
    try {
      const res = await AssetApproval.getApprovalDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setApprovalDetail(data)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    getApprovalDetail,
    approvalDetail,
    loading
  }
}
