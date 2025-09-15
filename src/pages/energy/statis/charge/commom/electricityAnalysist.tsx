/*
 * @Author: liuyue
 * @Date: 2024-12-30 15:05:53
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 11:21:47
 * @Description: 水费-费用分析
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useCallback } from 'react'
import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { useResize } from '@/hooks'
import { useStyleStore } from '@store/style'
import { Empty } from '@/components'

const ElectricityAnalysist: React.FC<{ data: any }> = ({ data }) => {
  const [size] = useResize()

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
          console.log(params, '-----')

          return genHtml({
            title: params?.[0]?.axisValue,
            items: params?.map((item) => {
              return {
                label: item?.seriesName,
                value: item?.value,
                pointColor: item?.color,
                unit: '元',
              }
            }),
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
          data: data?.xAxis || [],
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
          name: '单位：元',
          nameGap: 30,
          nameTextStyle: { color: colorConfig.legendText, fontSize: 12, align: 'right' },
          splitNumber: 4,
          max: Max(data?.totalPeriodBill || []),
          interval: Interval(data?.totalPeriodBill || []),
        },
      ],
      series: [
        {
          name: '峰时段',
          type: 'bar',
          yAxisIndex: 0,
          data: data?.peakPeriodBill || [],
          barWidth: 20,
          stack: 'Ad',
          label: {
            show: false,
          },
          itemStyle: {
            color: '#71A8FD',
          },
        },
        {
          name: '平时段',
          type: 'bar',
          yAxisIndex: 0,
          stack: 'Ad',
          data: data?.regularPeriodBill || [],
          barWidth: 30,
          label: {
            show: false,
          },
          itemStyle: {
            color: '#76E0A4',
          },
        },
        {
          name: '谷时段',
          type: 'bar',
          yAxisIndex: 0,
          stack: 'Ad',
          data: data?.valleyPeriodBill || [],
          barWidth: 30,
          label: {
            show: false,
          },
          itemStyle: {
            color: '#A6A8FF',
          },
        },
        {
          name: '总费用',
          type: 'line',
          yAxisIndex: 0,
          data: data?.totalPeriodBill || [],
          smooth: false,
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
              color: '#F9906B',
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
        },
      ],
    }
  }, [
    size,
    colorConfig.legendText,
    colorConfig.xAxisLabel,
    colorConfig.xAxisLine,
    colorConfig.yAxisLabel,
    colorConfig.yAxisLine,
    colorConfig.ySplitLine,
    data?.xAxis,
    data?.totalPeriodBill,
    data?.peakPeriodBill,
    data?.regularPeriodBill,
    data?.valleyPeriodBill,
    Max,
    Interval,
  ])

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        padding: '0 10px',
        height: '100%',
      }}
    >
      {data?.xAxis?.length !== 0 && <LineChart option={option} height="90%" />}

      {data?.xAxis?.length === 0 && (
        <div style={{ width: '100%', display: 'flex' }}>
          <Empty />
        </div>
      )}
    </div>
  )
}
export default ElectricityAnalysist
