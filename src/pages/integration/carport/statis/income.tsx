/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:00:09
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 16:25:19
 * @Description: 车场收入统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BarChart } from '@/components/charts'
import * as echarts from 'echarts/core'
// import { randomNumArr } from '@/utils/uuid'
import Tabs from './tabs'
import { useApi } from '@/hooks'

export const tabs = [
  {
    value: 0,
    label: '本月',
  },
  {
    value: 1,
    label: '本季度',
  },
  {
    value: 2,
    label: '本年',
  },
]

const ParkIcomBar: React.FC<{ version?: number }> = ({ version = 1 }) => {
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchParkLotRevenue, parkLotRevenue } = useParkOverviewApi()

  const [type, setType] = useState(0)

  const data = useMemo(() => {
    return {
      xAxis: parkLotRevenue.tempFlow?.map((item) => item.payTime),
      tempFlow: parkLotRevenue.tempFlow?.map((item) => item.cashAmount),
      cardFlow: parkLotRevenue.cardFlow?.map((item) => item.cashAmount),
    }
  }, [parkLotRevenue.cardFlow, parkLotRevenue.tempFlow])

  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4) : 4
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1) : 1
  }, [])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
          lineStyle: {
            color: '#7AB7F9',
            type: 'solid',
          },
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: '#8EA9D6',
            rotate: 45,
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          data: data.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#8EA9D6',
            fontSize: 12,
          },
          axisLine: {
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
          splitNumber: 4,
          max: Max([...data.cardFlow]),
          interval: Interval([...data.cardFlow]),
        },
      ],
      grid: {
        left: 0,
        right: '5%',
        top: '12%',
        bottom: '6%',
        containLabel: true,
      },
      series: [
        {
          name: '月卡',
          type: 'bar',
          barWidth: 8,
          data: data.cardFlow,
          showBackground: true,
          backgroundStyle: {
            color: '#ebf4fc',
          },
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
            borderRadius: [5, 5, 0, 0],
          },
        },
      ],
    }
  }, [Interval, Max, data.cardFlow, data.xAxis])

  useEffect(() => {
    fetchParkLotRevenue({ type })
  }, [fetchParkLotRevenue, type])

  return (
    <>
      <Tabs
        data={tabs}
        defaultValue={0}
        onChange={setType}
        style={{ top: version === 2 ? 16 : 83, right: version === 2 ? 24 : 40 }}
        version={2}
      />
      <BarChart option={option} height={version === 2 ? '95%' : '345px'} />
    </>
  )
}
export default ParkIcomBar
