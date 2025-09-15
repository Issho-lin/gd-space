/*
 * @Author: linqibin
 * @Date: 2024-01-18 16:19:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 16:48:20
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { QualityCheck } from '@/api/facility'
import { useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useQualityCheckApi() {
  const [total, setTotal] = useState(0)
  const [qualityCheckPages, setQualityCheckPages] = useState<QualityCheck.ResCheckTaskItem[]>([])
  /** 分页 */
  const { run: fetchQualityCheckPages, loading } = useRequest(async (params: QualityCheck.ReqCheckTaskPages) => {
    try {
      const res = await QualityCheck.getCheckTaskPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setQualityCheckPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  const [qualityCheckInfo, setQualityCheckInfo] = useState<QualityCheck.ResCheckTaskItem>()
  /** 查询 */
  const { run: fetchQualityCheckInfo, loading: detLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await QualityCheck.queryCheckTaskInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setQualityCheckInfo(data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 处理 */
  const fetchHandleQualityCheck = useRequest(
    async (params: QualityCheck.ReqHandleCheckTask, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityCheck.handleCheckTaskApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /**导出 */
  const fetchExportQualityCheck = useRequest(async (params: QualityCheck.ReqCheckTaskExport) => {
    try {
      const res: any = await QualityCheck.exportCheckTaskApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  /** 批处理 */
  const fetchBatchQualityCheck = useRequest(
    async (params: QualityCheck.ReqHandleCheckTask[], onSuccess?: VoidFunction) => {
      try {
        const res = await QualityCheck.batchCheckTaskApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    qualityCheckPages,
    fetchQualityCheckPages,
    fetchQualityCheckInfo,
    detLoading,
    qualityCheckInfo,
    fetchHandleQualityCheck,
    fetchExportQualityCheck,
    fetchBatchQualityCheck,
  }
}
