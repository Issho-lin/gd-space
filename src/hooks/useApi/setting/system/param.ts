/*
 * @Author: linqibin
 * @Date: 2021-12-13 11:09:45
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:00:18
 * @Description: 菜单设置api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Param } from '@/api/setting'

export function useParamApi() {
  const [total, setTotal] = useState(0)
  const [paramList, setParamList] = useState<Param.ListType[]>([])
  const fetchParamList = useCallback(async (params: Param.FetchListParams) => {
    try {
      const res = await Param.fetchParamListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setParamList(
          data.data.map((item) => ({
            key: item.projectId,
            ...item,
          })),
        )
      }
    } catch (err) {}
  }, [])
  const dispatchAddOrUpdateParam = useCallback(
    async (params: Param.AddOrUpdateParams & { isEdit?: boolean }, onSuccess?: () => void) => {
      try {
        let dispatch = Param.dispatchAddParamApi
        if (params.isEdit) {
          dispatch = Param.dispatchUpdateParamApi
        }
        delete params.isEdit
        delete params.projectCode
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const dispatchDeleteParam = useCallback(
    async (params: Param.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Param.dispatchDeleteParamApi(params)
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
    paramList,
    fetchParamList,
    dispatchAddOrUpdateParam,
    dispatchDeleteParam,
  }
}
