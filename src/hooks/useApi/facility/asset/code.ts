/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:41:38
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-15 18:31:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetCode } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAssetNumberRule() {
  const [assetNumberRule, setAssetNumberRule] = useState<any>()

  const fetchAssetNumberRule = useCallback(async () => {
    try {
      const res: any = await AssetCode.fetchAssetNumberRuleApi()
      const { code, data } = res
      if (code === 200) {
        setAssetNumberRule(data)
      }
    } catch (error) {}
  }, [])

  const updateNumberRule = useRequest(
    async (params: AssetCode.updateNumberRule, onSuccess: () => void) => {
      try {
        const res: any = await AssetCode.updateNumberRuleApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    assetNumberRule,
    fetchAssetNumberRule,
    updateNumberRule,
  }
}
