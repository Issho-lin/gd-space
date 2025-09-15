/*
 * @Author: linqibin
 * @Date: 2024-12-31 17:49:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-31 17:51:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyTrend } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useEnergyTrendApi() {
  const {
    run: getEnergyTrend,
    data: dataSource = [],
    loading,
  } = useRequest(
    async (params: EnergyTrend.ReqEnergyTrend) => {
      const res = await EnergyTrend.getEnergyTrendApi(params)
      if (res.code === 200) {
        console.log(res.data)
        return res.data
      }
    },
    { manual: true },
  )

  return {
    getEnergyTrend,
    dataSource,
    loading,
  }
}
