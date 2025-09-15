/*
 * @Author: liuyue
 * @Date: 2023-04-20 15:21:13
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-20 17:32:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Parameter } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useDeviceApi() {
  const [total, setTotal] = useState(0)
  const [parameterList, setParameterList] = useState<any[]>([])

  const { run: fetchParameterList, loading } = useRequest(async (params: Parameter.parameterParams) => {
    try {
      const res: any = await Parameter.fetchSceneParameterApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setParameterList(
          data.data.map((item: any) => {
            return { ...item, isShowSave: false }
          }),
        )
      }
    } catch (error) {}
  }, { manual: true })

  const saveParameter = useRequest(
    async (params: Parameter.saveparameterParams, sucess: () => void) => {
      try {
        const res: any = await Parameter.saveSceneParameterApi(params)
        const { code } = res
        if (code === 200) {
          sucess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteParameter = useCallback(async (params: { id: number }, sucess: () => void) => {
    try {
      const res: any = await Parameter.deleteSceneParameterApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, [])

  return {
    total,
    parameterList,
    setParameterList,
    fetchParameterList,
    saveParameter,
    deleteParameter,
    loading
  }
}
