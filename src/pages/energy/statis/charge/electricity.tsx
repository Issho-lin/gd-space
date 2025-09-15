/*
 * @Author: liuyue
 * @Date: 2024-12-30 08:59:55
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-07 17:52:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import ProjectSelect from '../../common/project'
import Panel from './commom/panel'
import Title from '@/pages/community/access/overview/title'
import styles from './electricity.module.less'
import { useEffect, useState } from 'react'
import Search from './commom/search'
import { useApi } from '@hooks'
import ElectricityAnalysist from './commom/electricityAnalysist'
import ElectricityPieStatis from './commom/pieStatis'

const ElectricityChargeAnalyse: React.FC = () => {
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
    getEnergyTypeConfig({ projectId, typeCode: 'power_smart_meter' })
  }, [getEnergyTypeConfig, projectId])

  useEffect(() => {
    if (!projectId || !typeId || !dateType || !timePeriod) return
    getTimeCompareAnalysis({
      projectId,
      typeCode: 'power_smart_meter',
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

      <Panel data={timeCompareAnalysis} type={'电'} />
      <div className={styles.bottom}>
        <div className={styles['b-left']}>
          <Title version={5}>费用占比</Title>

          <div className={styles.charts}>
            {timeCompareAnalysis?.electricityPie && (
              <ElectricityPieStatis data={timeCompareAnalysis?.electricityPie} />
            )}
          </div>
        </div>

        <div className={styles['b-right']}>
          <Title version={5}>费用分析</Title>
          <div className={styles.charts}>
            {timeCompareAnalysis?.electricityBar && (
              <ElectricityAnalysist data={timeCompareAnalysis?.electricityBar} />
            )}
          </div>
        </div>
      </div>
    </Main>
  )
}
export default ElectricityChargeAnalyse
