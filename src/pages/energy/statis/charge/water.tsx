/*
 * @Author: linqibin
 * @Date: 2024-12-27 16:51:32
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-09 10:23:57
 * @Description: 电费分析
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { useEffect, useState } from 'react'
import ProjectSelect from '../../common/project'
import Title from '@/pages/community/access/overview/title'
import Panel from './commom/panel'
import styles from './water.module.less'
import Search from './commom/search'
import { useApi } from '@hooks'
import WaterAnalysistsx from './commom/waterAnalysistsx'

const WaterChargeAnalyse: React.FC = () => {
  const { useTimeCompareAnalysisApi } = useApi('EnergyStatis')
  const { getEnergyTypeConfig, typeId, getTimeCompareAnalysis, timeCompareAnalysis } =
    useTimeCompareAnalysisApi()

  const [projectId, setProjectId] = useState<number>()
  //时间维度
  const [dateType, setDateType] = useState('DAY')
  const [timePeriod, setTimePeriod] = useState()

  const onSearch = (v) => {
    console.log(v)
    setDateType(v.timeDimension)
    setTimePeriod(v.timePeriod)
  }

  useEffect(() => {
    if (!projectId) return
    getEnergyTypeConfig({ projectId, typeCode: 'water_smart_water_meter' })
  }, [getEnergyTypeConfig, projectId])

  useEffect(() => {
    if (!projectId || !typeId || !dateType || !timePeriod) return
    getTimeCompareAnalysis({
      projectId,
      typeCode: 'water_smart_water_meter',
      typeId,
      dateType,
      timePeriod,
    })
  }, [dateType, getEnergyTypeConfig, getTimeCompareAnalysis, projectId, timePeriod, typeId])

  return (
    <Main>
      <ProjectSelect
        value={projectId}
        onChange={setProjectId}
        extra={<Search onChange={onSearch} />}
      />

      <Panel data={timeCompareAnalysis} type={'水'} />

      <div className={styles.main}>
        <Title version={5}>费用分析</Title>
        <div className={styles.charts}>
          <WaterAnalysistsx data={timeCompareAnalysis?.waterBar} />
        </div>
      </div>
    </Main>
  )
}
export default WaterChargeAnalyse
