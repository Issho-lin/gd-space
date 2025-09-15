/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:47:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-15 09:24:54
 * @Description: 通行分析
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { useProjTraffic } from '../hooks/useProjectApi'
import { cfz } from '@/components/charts/tool'

// type PropsType = {
//   chartData: {
//     xAxis: string[]
//     trafficFlow: number[]
//     personFlow: number[]
//   }
// }

const Access: React.FC = () => {
  const { trafficChart: chartData } = useProjTraffic(0)

  const option = useMemo(() => {
    return {
      legend: {
        data: ['人流量', '车流量'],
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
        top: '20%',
        bottom: '18%',
        containLabel: true,
      },
      color: ['#158EFF', '#3DCDFF'],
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
          name: '流量（次）',
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: chartData.xAxis.length ? 'center' : 'left',
          },
          // ...interval,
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
          symbolSize: cfz(8),
          data: chartData.personFlow,
        },
        {
          name: '车流量',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: cfz(8),
          data: chartData.trafficFlow,
        },
      ],
    }
  }, [chartData])
  return <LineChart option={option} height="100%" />
}
export default Access
