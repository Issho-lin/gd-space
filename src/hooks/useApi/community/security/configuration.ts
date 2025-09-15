/*
 * @Author: liuyue
 * @Date: 2022-04-06 15:35:57
 * @LastEditors: liuyue
 * @LastEditTime:  2022-04-06 16:32:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { SecurityConfig } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useConfigAPi() {
  const [total, setTotal] = useState(0)
  const [configList, setConfigList] = useState([])

  const { run: fetchConfigList, loading } = useRequest(async (params: SecurityConfig.FetchConfigParams) => {
    try {
      const res: any = await SecurityConfig.fetchAccessProjectConfigApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setConfigList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    configList,
    fetchConfigList,
    loading
  }
}

export function useAddConfigApi() {
  const { run: dispatchAddConfig, loading } = useRequest(
    async (params: SecurityConfig.ConfigParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityConfig.dispatchAddConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    dispatchAddConfig,
    loading
  }
}

export function useDeleteConfigApi() {
  const dispatchDeleteConfig = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await SecurityConfig.deleteConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    dispatchDeleteConfig,
  }
}

export function useModifyConfigApi() {
  const { run: dispatchModifyConfig, loading } = useRequest(
    async (params: SecurityConfig.ConfigParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityConfig.dispatchModifyConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    dispatchModifyConfig,
    loading
  }
}
