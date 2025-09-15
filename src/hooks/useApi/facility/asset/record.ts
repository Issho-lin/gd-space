/*
 * @Author: linqibin
 * @Date: 2023-06-20 10:40:19
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-20 10:45:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetRecord } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useAssetAdjustRecordApi() {
  const [total, setTotal] = useState(0)
  const [adjustRecordList, setAdjustRecordList] = useState<AssetRecord.ResAdjustRecord[]>([])
  /** 分页查询调整记录 */
  const { run: getAssetAdjustRecordPage, loading } = useRequest(async (params: AssetRecord.ReqAdjustRecord) => {
    try {
      const res = await AssetRecord.getAdjustRecordPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data?.total ?? 0)
        setAdjustRecordList(data?.records ?? [])
      }
    } catch (error) {}
  }, { manual: true })
  return {
    total,
    loading,
    adjustRecordList,
    getAssetAdjustRecordPage,
  }
}
