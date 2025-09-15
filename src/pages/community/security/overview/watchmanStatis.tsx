/*
 * @Author: liuyue
 * @Date: 2022-04-01 12:03:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 12:00:27
 * @Description:巡更次数
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useCallback, useEffect } from 'react'
import { LineChart } from '@/components/charts'
import Tabs from '@/pages/community/park/overview/tabs'
import { genHtml } from '@/components/charts/basicTooltip'
import { useResize, useApi } from '@/hooks'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'

export const tabs = [
  {
    value: 1,
    label: '近7天',
  },
  {
    value: 2,
    label: '近30天',
  },
]

const barColor = {
  type: 'linear',
  x: 0,
  y: 0,
  x2: 1,
  y2: 1,
  colorStops: [
    { offset: 0, color: '#1677FF' },
    { offset: 1, color: '#83B7FF' },
  ],
  global: false, // 缺省为 false
}
const WatchmanStatis: React.FC = () => {
  const [size] = useResize()
  const { useJobPatrolCountAPi } = useApi('SecurityOverview')
  const { patrolCount, fetchPatrolCount } = useJobPatrolCountAPi() // 巡更次数的统计

  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4) : 4
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1) : 1
  }, [])

  const [type, setType] = useState(1)

  useEffect(() => {
    fetchPatrolCount({ type })
  }, [fetchPatrolCount, type])

  const theme = useStyleStore((state) => state.theme)
  const colorConfig = useMemo(() => {
    if (theme === 'dark') {
      return {
        xAxisLabel: '#ffffffcc',
        xAxisLine: '#264B97',
        yAxisLabel: '#ffffffcc',
        yAxisLine: '#264B97',
        ySplitLine: '#264B97',
        legendText: '#ffffffcc',
      }
    }
    return {
      xAxisLabel: '#C1C1C1',
      xAxisLine: 'rgba(103, 160, 255, 0.48)',
      yAxisLabel: '#C1C1C1',
      yAxisLine: 'rgba(103, 160, 255, 0.48)',
      ySplitLine: 'rgba(54, 102, 184, 0.16)',
      legendText: 'rgba(66, 66, 66, 1)',
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      grid: {
        left: size < 1450 ? '5%' : '4%',
        right: size < 1450 ? '8%' : '5%',
        top: '20%',
        bottom: '11%',
        containLabel: true,
      },
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0, // 默认padding重置为0
        formatter: (params: any) => {
          const { name, value, seriesName, color } = params[0]
          return genHtml({
            title: name,
            items: [
              { label: seriesName, value: value, pointColor: color?.colorStops[0]?.color || color },
              {
                label: params[1]?.seriesName,
                value: params[1]?.value,
                pointColor: params[1]?.color,
                unit: '%',
              },
            ],
          })
        },
      },
      legend: {
        show: true,
        bottom: '0%',
        selectedMode: true,
        textStyle: { color: colorConfig.legendText },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: colorConfig.xAxisLabel,
          },
          axisLine: {
            lineStyle: {
              color: colorConfig.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: patrolCount?.xAxis,
          name: '',
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: colorConfig.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: colorConfig.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: colorConfig.ySplitLine,
              type: 'dashed',
            },
          },
          name: '次数',
          nameGap: 30,
          nameTextStyle: { color: colorConfig.legendText, fontSize: 12, align: 'right' },
          splitNumber: 4,
          max: Max(patrolCount?.yAxis),
          interval: Interval(patrolCount?.yAxis),
        },
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: colorConfig.yAxisLabel,
            fontSize: 12,
            formatter: '{value}%',
          },
          axisLine: {
            lineStyle: {
              color: colorConfig.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
            lineStyle: {
              color: colorConfig.ySplitLine,
              type: 'dashed',
            },
          },
          name: '完成率',
          nameGap: 30,
          nameTextStyle: { color: colorConfig.legendText, fontSize: 12, align: 'left' },
          splitNumber: 4,
          max: Max(patrolCount?.pAxis),
          interval: Interval(patrolCount?.pAxis),
        },
      ],
      series: [
        {
          name: '巡更次数',
          type: 'bar',
          yAxisIndex: 0,
          data: patrolCount?.yAxis,
          barWidth: 10,
          label: {
            show: false,
          },
          itemStyle: {
            color: barColor,
            borderRadius: [7, 7, 0, 0],
          },
        },
        {
          name: '完成率',
          type: 'line',
          yAxisIndex: 1,
          data: patrolCount?.pAxis,
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          hoverAnimation: false,
          connectNulls: true,
          label: {
            show: false,
          },
          itemStyle: {
            normal: {
              color: '#FF6600',
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
        },
      ],
    }
  }, [Interval, Max, patrolCount, size, colorConfig])

  return (
    <>
      <Tabs
        data={tabs}
        version={2}
        defaultValue={1}
        onChange={setType}
        style={{ top: 20, right: 24 }}
      />
      {patrolCount?.xAxis?.length !== 0 && <LineChart option={option} height="91%" />}
      {patrolCount?.xAxis?.length === 0 && <Empty />}
    </>
  )
}
export default WatchmanStatis
