/*
 * @Author: linqibin
 * @Date: 2023-06-01 14:10:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-01 17:25:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Title from './title'
import DataPanel from './dataPanel'
import { useApi } from '@/hooks'
import { useEffect } from 'react'

const YearContrast: React.FC = () => {
  const {
    LightingOverview: { useEnergyContrast },
  } = useApi('Lighting')
  const { fetchYearEnergyContrast, yearEnergyContrast } = useEnergyContrast()

  useEffect(() => {
    fetchYearEnergyContrast()
  }, [fetchYearEnergyContrast])
  return (
    <>
      <Title text="年度能耗对比" />
      <DataPanel data={yearEnergyContrast} />
    </>
  )
}
export default YearContrast
