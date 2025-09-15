/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:41:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-17 11:41:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetExamine } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useExamine() {
  const [examineList, setExamineList] = useState([])
  const [total, setTotal] = useState(0)

  const [assetApprover, setAssetApprover] = useState<any>({})
  const [staffList, setStaffList] = useState<any>([])

  const { run: fetchStaffList, loading: staffLoading } = useRequest(
    async (params: AssetExamine.EmployeeList) => {
      try {
        const res: any = await AssetExamine.fetchEmployeeListApi(params)
        const { code, data } = res
        if (code === 200) {
          setStaffList(data)
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: fetchPostEmployeeList, loading } = useRequest(
    async (params: AssetExamine.ExaminePage) => {
      try {
        const res: any = await AssetExamine.fetchExaminePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setExamineList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const fetchAssetApprover = useCallback(async (params: { id: string }) => {
    try {
      const res: any = await AssetExamine.fetchAssetApproverApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetApprover(data)
      }
    } catch (error) {}
  }, [])

  const EditExamine = useRequest(
    async (params: AssetExamine.EditExamine, onSuccess: () => void) => {
      try {
        const res: any = await AssetExamine.EditExamineApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const EnableExamine = useRequest(
    async (params: AssetExamine.EnableExamine, onSuccess: () => void) => {
      try {
        const res: any = await AssetExamine.EnableExamineApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    examineList,
    total,
    fetchPostEmployeeList,
    EditExamine,
    EnableExamine,
    assetApprover,
    fetchAssetApprover,
    staffLoading,
    staffList,
    fetchStaffList,
    loading,
  }
}
