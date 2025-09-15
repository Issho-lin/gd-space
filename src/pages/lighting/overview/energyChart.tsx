/*
 * @Author: linqibin
 * @Date: 2023-06-01 16:04:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 18:02:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@/components'
import { BarChart } from '@/components/charts'
import { DatePicker, Space } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import * as echarts from 'echarts/core'
import Title from './title'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import { genHtml } from '@/components/charts/basicTooltip'

const options = [
  { value: 'week', label: '按周' },
  { value: 'month', label: '按月' },
  { value: 'year', label: '按年' },
]

const EnergyChart: React.FC = () => {
  const [timeType, setTimeType] = useState<'week' | 'month' | 'year'>('year')
  const [date, setDate] = useState(dayjs())

  const {
    LightingOverview: { useEnergyOverview },
  } = useApi('Lighting')
  const { fetchEnergyOverview, energyChartData } = useEnergyOverview()

  const barWidth = useMemo(() => {
    if (timeType === 'month') {
      return 10
    } else {
      return 20
    }
  }, [timeType])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        padding: 0,
        // formatter: `${'{b}'}<br />能耗总量：<span style="color: #EA5532;font-weight: 600;">{c}kW·h</span>`,
        formatter: (params: any) => {
          console.log(params)
          return genHtml({
            title: params[0].seriesName,
            items: params.map((item: any) => ({
              label: item.marker + item.name,
              value: item.value,
            })),
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: '#A2A2A2',
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          data: energyChartData.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：kW·h',
          nameGap: 25,
          nameTextStyle: {
            color: '#A2A2A2',
            fontSize: 12,
            align: 'center',
          },
          axisLabel: {
            show: true,
            color: '#A2A2A2',
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '20',
        right: 20,
        top: '18%',
        bottom: 10,
        containLabel: true,
      },
      series: [
        {
          name: '能耗总量',
          type: 'bar',
          barWidth,
          data: energyChartData.data,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#8A83ED',
              },
              {
                offset: 1,
                color: '#4F92FA',
              },
            ]),
            borderRadius: [10, 10, 0, 0],
          },
        },
      ],
    }
  }, [barWidth, energyChartData.data, energyChartData.xAxis])

  const [startTime, endTime] = useMemo(() => {
    if (timeType === 'week') {
      const startDate = dayjs(date).subtract((dayjs(date).day() || 7) - 1, 'day')
      return [startDate.format('YYYY-MM-DD'), startDate.add(6, 'day').format('YYYY-MM-DD')]
    }
    if (timeType === 'month') {
      return [
        dayjs(date).startOf('month').format('YYYY-MM-DD'),
        dayjs(date).endOf('month').format('YYYY-MM-DD'),
      ]
    }
    return [
      dayjs(date).startOf('year').format('YYYY-MM-DD'),
      dayjs(date).endOf('year').format('YYYY-MM-DD'),
    ]
  }, [date, timeType])

  useEffect(() => {
    fetchEnergyOverview({ startTime, endTime, timeType })
  }, [endTime, fetchEnergyOverview, startTime, timeType])

  return (
    <>
      <Title text="能耗总览">
        <Space>
          <Select
            options={options}
            style={{ width: 164 }}
            value={timeType}
            onChange={setTimeType}
          />
          <DatePicker
            picker={timeType as any}
            value={date}
            onChange={setDate as any}
            allowClear={false}
            style={{ width: 164, backgroundColor: 'rgba(229, 238, 247, 0.38)', border: 0 }}
          />
        </Space>
      </Title>
      <BarChart height="calc(100% - 32px)" option={option} />
    </>
  )
}
export default EnergyChart
