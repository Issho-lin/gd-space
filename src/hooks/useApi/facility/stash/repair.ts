/*
 * @Author: liuyue
 * @Date: 2023-07-05 15:15:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:25:14
 * @Description: 维修领用
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState } from 'react'
import { StashRepair } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useRepairApi() {
  const [total, setTotal] = useState(0)
  const [repairPages, setRepairPages] = useState([])
  /** 分页 */
  const { run: fetchRepairPages, loading } = useRequest(async (params: StashRepair.RepairPage) => {
    try {
      const res: any = await StashRepair.fetchRepairPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setRepairPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 维修领用审核 */
  const onProcessRepair = useRequest(
    async (params: StashRepair.onProcessRepair, onSuccess?: VoidFunction) => {
      try {
        const res = await StashRepair.onProcessRepairApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  //根据id查询查看维修领用详情
  const [repairDetail, setRepairDetail] = useState<any>({})
  const { run: fetchRepairDetail, loading: detLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res: any = await StashRepair.fetchRepairDetail(params)
      const { code } = res
      if (code === 200) {
        setRepairDetail(res.data || {})
      } else {
        setRepairDetail({})
      }
    } catch (error) {}
  }, { manual: true })

  // 导出
  const exportRepair = useRequest(async (params: StashRepair.RepairFilter) => {
    try {
      const res: any = await StashRepair.exportRepairApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    loading,
    repairPages,
    fetchRepairPages,
    onProcessRepair,
    repairDetail,
    detLoading,
    fetchRepairDetail,
    exportRepair,
  }
}
