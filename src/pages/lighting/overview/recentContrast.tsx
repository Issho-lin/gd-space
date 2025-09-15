/*
 * @Author: linqibin
 * @Date: 2023-06-01 14:10:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-01 14:21:43
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Title from './title'
import DataPanel from './dataPanel'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

const RecentContrast: React.FC = () => {
  const {
    LightingOverview: { useEnergyContrast },
  } = useApi('Lighting')
  const { recentEnergyContrast, fetchRecentEnergyContrast } = useEnergyContrast()

  useEffect(() => {
    fetchRecentEnergyContrast()
  }, [fetchRecentEnergyContrast])

  return (
    <>
      <Title text="近期能耗对比" />
      <DataPanel data={recentEnergyContrast} />
    </>
  )
}
export default RecentContrast
