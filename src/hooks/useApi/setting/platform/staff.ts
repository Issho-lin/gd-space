/*
 * @Author: linqibin
 * @Date: 2021-12-13 12:15:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:31:02
 * @Description: 员工数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Staff } from '@/api/setting'
import { CredentialsTypes, Genders } from '@/assets/define/const'
import { useRequest } from 'ahooks'
// import { encryptionTel } from '@/utils/format'

export function useStaffAPi() {
  const [total, setTotal] = useState(0)
  const [staffList, setStaffList] = useState<Staff.ListType[]>([])
  const { run: fetchStaffList, loading } = useRequest(async (params: Staff.FetchListParams) => {
    try {
      const res = await Staff.fetchStaffListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setStaffList(
          data.data.map((item) => ({
            ...item,
            key: item.employeeId,
            genderName: Genders.find((g) => g.value === item.gender)?.label,
            certificateTypeName: CredentialsTypes.find((c) => c.value === item.certificateType)
              ?.label,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateStaff, loading: confirmLoading } = useRequest(
    async (params: Staff.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Staff.dispatchAddStaffApi
        if (params.employeeId) {
          dispatch = Staff.dispatchUpdateStaffApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const dispatchDeleteStaff = useCallback(
    async (params: Staff.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Staff.dispatchDeleteStaffApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    staffList,
    setStaffList,
    fetchStaffList,
    dispatchAddOrUpdateStaff,
    dispatchDeleteStaff,
    loading,
    confirmLoading
  }
}

export function useStaffWithUserList() {
  const [total, setTotal] = useState(0)
  const [staffList, setStaffList] = useState<Staff.ListType[]>([])
  const [loading, setLoading] = useState(false)
  const fetchStaffList = useCallback(async (params: Staff.FetchListParams) => {
    try {
      setLoading(true)
      const res = await Staff.fetchStaffWithUserListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setStaffList(
          data.data.map((item) => ({
            ...item,
            key: item.employeeId,
            genderName: Genders.find((g) => g.value === item.gender)?.label,
            certificateTypeName: CredentialsTypes.find((c) => c.value === item.certificateType)
              ?.label,
          })),
        )

        setLoading(false)
      }
    } catch (err) {}
  }, [])

  return {
    total,
    staffList,
    loading,
    fetchStaffList,
  }
}
