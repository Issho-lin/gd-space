/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:00:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 15:39:46
 * @Description: 车场收入统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BarChart } from '@/components/charts'
// import { randomNumArr } from '@/utils/uuid'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'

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

  const theme = useStyleStore((state) => state.theme)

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

  const legendColor = useMemo(() => {
    return theme === 'dark' ? '#ffffffc9' : '#403E3E'
  }, [theme])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // axisPointer: {
        //   animation: false,
        //   lineStyle: {
        //     color: '#7AB7F9',
        //     type: 'solid',
        //   },
        // },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            title: params[0].name,
            items: [
              {
                label: params[0].seriesName,
                value: params[0].value,
                pointColor: params[0].color,
              },
              {
                label: params[1].seriesName,
                value: params[1].value,
                pointColor: params[1].color,
              },
            ],
          })
        },
      },
      legend: {
        x: 'center',
        bottom: 0,
        data: ['临停', '月卡'],
        icon: 'circle',
        textStyle: {
          color: legendColor,
          fontSize: 14,
        },
        itemWidth: 6,
        itemHeight: 6,
        itemGap: 20,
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
          max: Max([...data.cardFlow, ...data.tempFlow]),
          interval: Interval([...data.cardFlow, ...data.tempFlow]),
        },
      ],
      grid: {
        left: 0,
        right: '5%',
        top: '12%',
        bottom: '13%',
        containLabel: true,
      },
      series: [
        {
          name: '临停',
          type: 'bar',
          barWidth: 8,
          data: data.tempFlow,
          itemStyle: {
            color: '#3cbfd5',
            borderRadius: [5, 5, 0, 0],
          },
        },
        {
          name: '月卡',
          type: 'bar',
          barWidth: 8,
          data: data.cardFlow,
          itemStyle: {
            color: '#867eea',
            borderRadius: [5, 5, 0, 0],
          },
        },
      ],
    }
  }, [Interval, Max, data.cardFlow, data.tempFlow, data.xAxis, legendColor])

  useEffect(() => {
    fetchParkLotRevenue({ type })
  }, [fetchParkLotRevenue, type])

  return (
    <>
      <Tabs
        data={tabs}
        defaultValue={0}
        onChange={setType}
        style={{ top: 0, right: 0 }}
        version={2}
      />
      <BarChart option={option} height={version === 2 ? '95%' : '345px'} />
    </>
  )
}
export default ParkIcomBar
