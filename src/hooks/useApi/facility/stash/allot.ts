import { StashAllot } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useStashAllotApi() {
  const [total, setTotal] = useState(0)
  const [allotPages, setAllotPages] = useState<StashAllot.ResAllotPages[]>([])

  const { run: getAllotPages, loading } = useRequest(async (params: StashAllot.ReqAllotPages) => {
    try {
      const res = await StashAllot.getAllotPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setAllotPages(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  const [allotDetail, setAllotDetail] = useState<StashAllot.ResAllotDetail>()
  const [approvalMaterialList, setApprovalMaterialList] = useState<
    StashAllot.ResAllotDetail['materialList']
  >([])
  const getAllotDetail = useCallback(async (params: { id: number }) => {
    try {
      const res = await StashAllot.getAllotDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setAllotDetail(data)
        setApprovalMaterialList(data.materialList)
      }
    } catch (error) {}
  }, [])

  const addAllot = useRequest(async (params: StashAllot.ReqAddAllot, onSuccess?: VoidFunction) => {
    try {
      const res = await StashAllot.addAllotApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, { manual: true })

  const allotApproval = useCallback(
    async (params: StashAllot.ReqAllotApproval, onSuccess?: VoidFunction) => {
      try {
        const res = await StashAllot.allotApprovalApi(params)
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
    loading,
    allotPages,
    getAllotPages,
    allotDetail,
    getAllotDetail,
    approvalMaterialList,
    setApprovalMaterialList,
    addAllot,
    allotApproval,
  }
}
