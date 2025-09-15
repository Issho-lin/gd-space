/*
 * @Author: linqibin
 * @Date: 2022-06-02 12:10:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-30 17:24:23
 * @Description: 人行
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import Tabs from '../project/tab'
import { cfz } from '@/components/charts/tool'
import { useOrgPersonFlow } from '../hooks/useOrgApi'

const tabs = [
  {
    label: '今日',
    value: 0,
  },
  {
    label: '昨日',
    value: 1,
  },
]

// type PropsType = {
//   onChange?: (active: React.Key) => void
//   chartData: {
//     xAxis: string[]
//     yAxis: number[]
//   }
// }

const Access: React.FC = () => {
  const {
    personFlowChart: chartData,
    changeAccessType: onChange,
    accessType: active,
  } = useOrgPersonFlow(1)

  const interval = useMemo(() => {
    if (Math.max(...(chartData.yAxis || [])) < 5) {
      return {
        interval: 1,
        min: 0,
        max: 5,
      }
    }
    return {}
  }, [chartData.yAxis])

  const option = useMemo(() => {
    return {
      legend: {
        show: false,
      },
      grid: {
        left: '4%',
        right: '4%',
        top: '24%',
        bottom: '10%',
        containLabel: true,
      },
      color: ['#3DCDFF'],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        confine: true,
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: cfz(12),
            color: '#FFFFFF',
          },
          axisLine: {
            lineStyle: {
              color: '#384D6B',
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          boundaryGap: false,
          data: chartData.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(12),
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
            },
          },
          name: '人次（次）',
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: chartData.yAxis.length ? 'center' : 'left',
          },
          ...interval,
        },
      ],
      series: [
        {
          name: '人流量',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: chartData.yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(66, 180, 219, 0.29)',
              },
              {
                offset: 1,
                color: 'rgba(66, 180, 219, 0)',
              },
            ]),
          },
        },
      ],
    }
  }, [chartData.xAxis, chartData.yAxis, interval])
  return (
    <>
      <Tabs data={tabs} onChange={onChange} active={active} />
      <LineChart option={option} height="calc(100% - 1.667vw)" />
    </>
  )
}
export default Access
