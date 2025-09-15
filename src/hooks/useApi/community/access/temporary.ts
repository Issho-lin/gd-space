/*
 * @Author: linqibin
 * @Date: 2022-01-20 11:10:02
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-26 17:56:56
 * @Description: 临时人员api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AccessTemporary } from '@/api/community'
import { useCallback, useState } from 'react'
import { CredentialsTypes, Genders, TemporaryUserTypes } from '@/assets/define/const'
import { useRequest } from 'ahooks'

export function useAccessTemporaryApi() {
  const [total, setTotal] = useState(0)
  const [temporaryList, setTemporaryList] = useState<AccessTemporary.ListType[]>([])
  const [accessInfo, setAccessInfo] = useState<AccessTemporary.TempAccessInfoType>()

  const { run: fetchTemporaryList, loading } = useRequest(async (params: AccessTemporary.FetchListParams) => {
    try {
      const res = await AccessTemporary.fetchTemporaryListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setTemporaryList(
          data.data.map((item) => ({
            ...item,
            key: item.personId,
            genderName: Genders.find((g) => g.value === item.gender)?.label,
            personTypeName: TemporaryUserTypes.find((p) => p.value === item.personType)?.label,
            certificateTypeName: CredentialsTypes.find((c) => c.value === item.certificateType)
              ?.label,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  const { runAsync: dispatchAddOrUpdateTemporary, loading: confirmLoading } = useRequest(
    async (params: AccessTemporary.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = AccessTemporary.addTemporaryApi
        if (params.personId) {
          dispatch = AccessTemporary.updateTemporaryApi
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
  const dispatchDeleteTemporary = useCallback(
    async (params: { personId: number }, onSuccess?: () => void) => {
      try {
        const res = await AccessTemporary.deleteTemporary(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const { runAsync: fetchTemporaryAccessInfo, loading: accessLoading } = useRequest(async (params: { personId: number }) => {
    try {
      const res = await AccessTemporary.fetchTemporaryAccessInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setAccessInfo(data)
        return data
      }
    } catch (err) {}
  }, { manual: true })

  return {
    fetchTemporaryList,
    temporaryList,
    total,
    dispatchAddOrUpdateTemporary,
    dispatchDeleteTemporary,
    fetchTemporaryAccessInfo,
    accessInfo,
    loading, confirmLoading,
    accessLoading
  }
}

export function useTempInviteInfo() {
  const [tempInviteInfo, setTempInviteInfo] = useState<any>({})

  const fetchTempInviteInfo = useCallback(async (params: AccessTemporary.GetTempInviteInfo) => {
    try {
      const res: any = await AccessTemporary.fetchTempInviteInfoApi(params)
      const { data, code } = res
      if (code === 200) {
        setTempInviteInfo(data ? data : {})
      }
    } catch (err) {}
  }, [])
  return { fetchTempInviteInfo, tempInviteInfo }
}
