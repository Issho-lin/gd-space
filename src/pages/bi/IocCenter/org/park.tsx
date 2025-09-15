/*
 * @Author: linqibin
 * @Date: 2022-06-02 12:10:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-16 14:36:26
 * @Description: 人行
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import Tabs from '../project/tab'
import { useOrgCarFlow } from '../hooks/useOrgApi'
import { cfz } from '@/components/charts/tool'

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
//     inFlow: number[]
//     outFlow: number[]
//   }
// }

const Park: React.FC = () => {
  const { carFlowChart: chartData, changeCarType: onChange, carType: active } = useOrgCarFlow(1)

  const interval = useMemo(() => {
    if (Math.max(...(chartData.inFlow || []), ...(chartData.outFlow || [])) < 5) {
      return {
        interval: 1,
        min: 0,
        max: 5,
      }
    }
    return {}
  }, [chartData.inFlow, chartData.outFlow])

  const option = useMemo(() => {
    return {
      legend: {
        data: ['出场', '进场'],
        x: 'right',
        top: '5%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        itemGap: cfz(20),
        icon: 'circle',
        textStyle: {
          color: '#FFFFFF',
          fontSize: cfz(12),
        },
      },
      grid: {
        left: '4%',
        right: '4%',
        top: '22%',
        bottom: '20%',
        containLabel: true,
      },
      color: ['#3DCDFF', '#E55E3F'],
      textStyle: {
        fontSize: '95%',
      },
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
          name: '次数（次）',
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: chartData.inFlow?.length || chartData.outFlow?.length ? 'center' : 'left',
          },
          ...interval,
        },
      ],
      series: [
        {
          name: '进场',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: chartData.inFlow,
        },
        {
          name: '出场',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: chartData.outFlow,
        },
      ],
    }
  }, [chartData, interval])
  return (
    <>
      <Tabs data={tabs} onChange={onChange} active={active} />
      <LineChart option={option} height="100%" />
    </>
  )
}
export default Park
