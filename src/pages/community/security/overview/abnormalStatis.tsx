/*
 * @Author: liuyue
 * @Date:  2022-03-30 11:00:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 12:00:55
 * @Description: 安防概览-任务异常数量
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useCallback, useEffect } from 'react'
import { LineChart } from '@/components/charts'
import Tabs from '@/pages/community/park/overview/tabs'
import { genHtml } from '@/components/charts/basicTooltip'
import { useApi, useResize } from '@/hooks'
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
    { offset: 0, color: '#8A83ED' },
    { offset: 1, color: '#4F92FA' },
  ],
  global: false, // 缺省为 false
}
const AbnormalStatis: React.FC = () => {
  const [size] = useResize()
  const { useJobExceptionAPi } = useApi('SecurityOverview')
  const { jobException, fetchJobException } = useJobExceptionAPi() // 任务异常数量的统计
  const [type, setType] = useState(1)

  useEffect(() => {
    fetchJobException({ type })
  }, [fetchJobException, type])

  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4) : 4
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1) : 1
  }, [])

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
        left: '5%',
        right: '3%',
        top: '20%',
        bottom: '0%',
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
            items: [{ label: seriesName, value: value, pointColor: color.colorStops[0].color }],
          })
        },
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
          data: jobException.xAxis,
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
          name: '数量（次）',
          nameGap: 30,
          nameTextStyle: { color: colorConfig.legendText, fontSize: 12 },
          splitNumber: 4,
          max: Max(jobException?.yAxis),
          interval: Interval(jobException?.yAxis),
        },
      ],
      series: [
        {
          name: '任务异常数量',
          type: 'bar',
          data: jobException.yAxis,
          barWidth: 10,
          label: {
            show: false,
            position: 'top',
            offset: [0, 2],
          },
          itemStyle: {
            color: barColor,
            borderRadius: [7, 7, 0, 0],
          },
        },
      ],
    }
  }, [Interval, Max, jobException, colorConfig])

  return (
    <>
      <Tabs
        data={tabs}
        version={2}
        defaultValue={1}
        onChange={setType}
        style={{ top: 14, right: 24 }}
      />
      {jobException?.xAxis?.length !== 0 && <LineChart option={option} height="83%" />}
      {jobException?.xAxis?.length === 0 && <Empty />}
    </>
  )
}
export default AbnormalStatis
