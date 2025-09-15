/*
 * @Author: liuyue
 * @Date: 2023-07-05 15:15:11
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-10 10:39:26
 * @Description: 基础设置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashBasic } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useBasicSetApi() {
  const [basicSet, setBasicSet] = useState<any>()
  /** 分页 */
  const fetchBasicPages = useCallback(async () => {
    try {
      const res: any = await StashBasic.fetchBasicPagesApi()
      const { code, data } = res
      if (code === 200) {
        setBasicSet(data)
      }
    } catch (error) {}
  }, [])
  /** 更新 */
  const updataBasic = useRequest(
    async (params: StashBasic.UpdataBasic, onSuccess?: VoidFunction) => {
      try {
        const res = await StashBasic.updataBasicApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    basicSet,
    fetchBasicPages,
    updataBasic,
  }
}
