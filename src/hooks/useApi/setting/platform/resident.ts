/*
 * @Author: linqibin
 * @Date: 2021-12-07 17:20:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:24:37
 * @Description: 住户数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Resident } from '@/api/setting'
// import { encryptionTel } from '@/utils/format'
import { ClientTypes, CredentialsTypes, Genders } from '@/assets/define/const'
import { useRequest } from 'ahooks'

export const ClientRegisterType = [
  {
    value: 0,
    label: '平台',
  },
  {
    value: 1,
    label: '小程序',
  },
]
export function useResidentApi() {
  const [residentList, setResidentList] = useState<Resident.ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchResidentList, loading } = useRequest(async (params: Resident.FetchListParams) => {
    try {
      const res = await Resident.fetchResidentListApi(params)
      const { code, data } = res
      if (code === 200) {
        setResidentList(
          data.data.map((item) => ({
            key: item.clientId,
            clientTypeName: ClientTypes.find((c) => c.value === item.clientType)?.label || '--',
            clientCertificateTypeName:
              CredentialsTypes.find((c) => c.value === item.clientCertificateType)?.label || '--',
            genderName: Genders.find((g) => g.value === item.gender)?.label || '--',
            registerTypeName:
              ClientRegisterType.find((c) => c.value === item.registerType)?.label || '--',
            ...item,
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateResident, loading: confirmLoading } = useRequest(
    async (params: Resident.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Resident.dispatchAddResidentApi
        if (params.clientCode) {
          dispatch = Resident.dispatchUpdateResidentApi
        }
        const res = await dispatch(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteResident = useCallback(
    async (params: Resident.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Resident.dispatchDeleteResidentApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    residentList,
    total,
    fetchResidentList,
    dispatchAddOrUpdateResident,
    dispatchDeleteResident,
    loading,
    confirmLoading
  }
}
