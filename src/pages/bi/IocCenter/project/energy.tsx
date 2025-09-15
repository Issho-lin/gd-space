/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:39:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:25:37
 * @Description: 能耗趋势分析
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import Tabs from './tab'
import { cfz } from '@/components/charts/tool'
import styles from './energy.vw.module.less'
import { useProjEnergy } from '../hooks/useProjectApi'

const tabs = [
  {
    label: '电',
    value: 1,
  },
  // {
  //   label: '水',
  //   value: 2,
  // },
  // {
  //   label: '气',
  //   value: 3,
  // },
]

const Energy: React.FC<{
  // onChange?: (active: React.Key) => void
  // chartData: {
  //   xAxis: string[]
  //   yAxis: number[]
  // }
  type?: number
}> = ({ type = 0 }) => {
  const { changeEnergyType: onChange, energyChartData: chartData } = useProjEnergy(type)

  const option = useMemo(() => {
    return {
      legend: {
        show: type === 0,
        data: ['能耗', '预警值'],
        x: 'right',
        top: '6%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        itemGap: cfz(16),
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
          //   data: [1, 2, 3, 4, 5, 6],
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
          name: '能耗(kW·h)',
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: chartData.yAxis.length ? 'center' : 'left',
          },
          // ...interval,
        },
      ],
      series: [
        {
          name: '能耗',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: cfz(8),
          //   data: [4, 5, 3, 6, 2],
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
        {
          name: '预警值',
          type: 'line',
          color: '#FF6600',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: cfz(8),
          lineStyle: {
            normal: {
              width: 1,
              // type: 'dashed'
            },
          },
          data: chartData.xAxis.map(() => chartData.max),
        },
      ],
    }
  }, [chartData.max, chartData.xAxis, chartData.yAxis, type])
  return (
    <>
      <Tabs data={tabs} onChange={onChange} active={1} />
      {type === 2 && <span className={styles.tip}>当月</span>}
      <LineChart option={option} height="100%" />
    </>
  )
}
export default Energy
