/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:09:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 10:47:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import styles from './index.module.less'
import { useApi } from '@/hooks'
import { useCallback } from 'react'
import BarChart from './bar'
import LineChart from './line'
import { useChart } from './const'
import Filter from './filter'
import { Title } from '@/components'
import Main from '@/layouts/main'

const LightingEnergy: React.FC = () => {
  //项目
  // const [projectId, setProjectId] = useState<any>()
  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  // useEffect(() => {
  //   fetchProjectOptions()
  // }, [fetchProjectOptions])

  const {
    LightingEnergy: { useLightingEnergyApi },
  } = useApi('Lighting')
  const { trendData, fetchTrendData, yearData, fetchYearData, moonData, fetchMoonData } =
    useLightingEnergyApi()

  const onFinish = useCallback(
    (v) => {
      console.log({ ...v })
      const { type } = v
      if (type === 'trend') {
        delete v.type
        if ((v.statType && v.timeType) || (v.startTime && v.endTime && v.statType)) {
          fetchTrendData({ ...v })
        }
      }
      if (type === 'year') {
        delete v.type
        if (v.statDay) {
          fetchYearData({ year: v.statDay })
        }
      }
      if (type === 'month') {
        delete v.type
        if ((v.timeType && v.statDay) || v.statStartDay || v.statEndDay) {
          fetchMoonData({
            analysisDimension: v.timeType,
            analysisDate: v.statDay,
            analysisStartDate: v.statStartDay,
            analysisEndDate: v.statEndDay,
          })
        }
      }
    },
    [fetchMoonData, fetchTrendData, fetchYearData],
  )

  const chartInfo = useChart({ trendData, yearData, moonData })
  return (
    <Main>
      <div className={styles.lightingEnergy}>
        {/* <div className={styles.project}>
        <Select
          options={projectOptions}
          placeholder="请选择项目"
          style={{ width: 260 }}
          allowClear
          showSearch
          optionFilterProp="label"
          onChange={(v) => {
            setProjectId(v)
          }}
        />
      </div> */}
        <Title nameOnly={true} />

        <div className={styles.chart}>
          {chartInfo.map((item) => {
            return (
              <div className={styles.item} key={item.key}>
                <div className={styles.top}>
                  <div className={styles.title}>{item.title}</div>
                  <div className={styles.filter}>
                    <Filter type={item.key} onFinish={onFinish} />
                  </div>
                </div>
                <div className={styles.chart}>
                  {item.type === 'bar' && (
                    <BarChart seriesData={item.seriesData} chartInfo={item.chartInfo} />
                  )}
                  {item.type === 'line' && (
                    <LineChart seriesData={item.seriesData} chartInfo={item.chartInfo} />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Main>
  )
}
export default LightingEnergy
