/*
 * @Author: linqibin
 * @Date: 2021-12-17 15:15:56
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:00:50
 * @Description: 短信管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Sms } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useSmsApi() {
  const [smsList, setSmsList] = useState<Sms.ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchSmsList, loading } = useRequest(async (params: Sms.FetchListParams) => {
    try {
      const res = await Sms.fetchSmsListApi(params)
      console.log(res)
      const { code, data } = res
      if (code === 200) {
        setSmsList(
          data.data.map((item) => ({
            ...item,
            key: item.id,
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateSms, loading: confirmLoading } = useRequest(
    async (params: Sms.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Sms.dispatchAddSmsApi
        if (params.id) {
          dispatch = Sms.dispatchUpdateSmsApi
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
  const dispatchDeleteSms = useCallback(
    async (params: Sms.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Sms.dispatchDeleteSmsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    smsList,
    total,
    fetchSmsList,
    dispatchAddOrUpdateSms,
    dispatchDeleteSms,
    loading,
    confirmLoading
  }
}
