/*
 * @Author: linqibin
 * @Date: 2021-12-21 16:16:10
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 09:59:33
 * @Description: 接口设置api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState } from 'react'
import { Interface } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useInterfaceApi() {
  const [interfaceList, setInterfaceList] = useState<Interface.ListType[]>([])
  const [total, setTotal] = useState(0)
  const fetchInterfaceList = useRequest(async (params: Interface.FetchListParams) => {
    try {
      const res = await Interface.fetchInterfaceListApi(params)
      const { data, code } = res
      if (code === 200) {
        setTotal(data.total)
        setInterfaceList(
          data.data.map((item) => ({
            ...item,
            key: item.id,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  const fetchInterfaceErrorInfo = useRequest(async (params: Interface.FetchErrorInfoParams) => {
    try {
      const res = await Interface.fetchInterfaceErrorInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
    } catch (err) {}
  }, { manual: true })
  const dispatchTestInterface = useRequest(
    async (params: Interface.TestParams, onSuccess?: () => void) => {
      try {
        const res = await Interface.dispatchTestInterfaceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    total,
    interfaceList,
    fetchInterfaceList,
    fetchInterfaceErrorInfo,
    dispatchTestInterface,
  }
}

export function useInterfaceExceptionApi() {
  const [exceptionList, setExceptionList] = useState<Interface.ExceptionLogType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchInterfaceExceptionLog, loading } = useRequest(
    async (params: Interface.FetchExceptionLogParams) => {
      try {
        const res = await Interface.fetchInterfaceExceptionLogApi(params)
        const { code, data } = res
        if (code === 200) {
          setExceptionList(
            data.data.map((item) => ({
              ...item,
              key: item.id,
            })),
          )
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    exceptionList,
    total,
    fetchInterfaceExceptionLog,
    loading
  }
}
