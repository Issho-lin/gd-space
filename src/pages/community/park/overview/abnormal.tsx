/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:02:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 09:58:20
 * @Description: 异常开闸
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BarChart } from '@/components/charts'
// import { randomNumArr } from '@/utils/uuid'
import { tabs } from './flow'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import { Empty } from '@/components'
import { genHtml } from '@/components/charts/basicTooltip'
import { useStyleStore } from '@store/style'

const ParkAbnormalCutOffBar: React.FC<{ version?: number }> = ({ version = 1 }) => {
  const { useParkOverviewApi } = useApi('ParkOverview')
  const { fetchParkAbnormalOpen, parkAbnormalOpen } = useParkOverviewApi()

  const [type, setType] = useState(0)

  const res = useMemo(() => {
    return {
      xAxis: parkAbnormalOpen?.map((item) => item.xpos),
      data: parkAbnormalOpen?.map((item) => item.flow),
    }
  }, [parkAbnormalOpen])

  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 6) * 6 >= 6 ? Math.ceil(Math.max(...v) / 6) * 6 : 6) : 6
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 6) >= 1 ? Math.ceil(Math.max(...v) / 6) : 1) : 1
  }, [])

  const theme = useStyleStore((state) => state.theme)

  const labelColor = useMemo(() => (theme === 'light' ? '#D1D1D1' : '#ffffffc9'), [theme])
  const lineColor = useMemo(
    () => (theme === 'light' ? '#CCDFFF' : 'rgba(103, 160, 255, 0.48)'),
    [theme],
  )

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        textStyle: {
          align: 'left',
        },
        axisPointer: {
          animation: false,
          // lineStyle: {
          //   color: '#7AB7F9',
          //   type: 'solid',
          // },
        },
        padding: 0,
        formatter: (params: any) => {
          const { seriesName, name, value } = params[0]
          return genHtml({
            title: name,
            items: [
              {
                label: seriesName,
                value: value,
                pointColor: '#7AB7F9',
              },
            ],
          })
        },
      },
      xAxis: [
        {
          type: 'value',
          axisLabel: {
            fontSize: 12,
            color: labelColor,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: lineColor,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: lineColor,
              type: 'dashed',
            },
          },
          ...(theme === 'dark'
            ? {}
            : {
                splitArea: {
                  show: true,
                  areaStyle: {
                    color: ['#FFFFFF', 'rgba(182, 209, 255, 0.12)'],
                  },
                },
              }),
          splitNumber: 6,
          max: Max(res.data),
          interval: Interval(res.data),
        },
      ],
      yAxis: [
        {
          type: 'category',
          axisLabel: {
            show: true,
            color: theme === 'dark' ? '#ffffffc9' : '#2B2B2B',
            fontSize: 14,
          },
          axisLine: {
            lineStyle: {
              color: lineColor,
              type: 'dashed',
            },
          },
          axisTick: {
            show: true,
            alignWithLabel: true,
          },
          data: res.xAxis,
        },
      ],
      grid: {
        left: '5%',
        right: '10%',
        top: '15%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '异常开闸',
          type: 'bar',
          barWidth: 10,
          stack: '车场收入',
          data: res.data,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#4F92FA', // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#8A83ED', // 100% 处的颜色
                },
              ],
              global: false, // 缺省为 false
            },
            borderRadius: [0, 5, 5, 0],
          },
        },
      ],
    }
  }, [Interval, Max, labelColor, lineColor, res.data, res.xAxis, theme])

  useEffect(() => {
    fetchParkAbnormalOpen({ type })
  }, [fetchParkAbnormalOpen, type])

  return (
    <>
      <Tabs
        data={tabs}
        defaultValue={0}
        onChange={setType}
        style={{ top: 28, right: 0 }}
        version={2}
      />
      {!res?.xAxis?.length ? (
        <Empty />
      ) : (
        <BarChart option={option} height={version === 2 ? '90%' : '355px'} />
      )}
    </>
  )
}
export default ParkAbnormalCutOffBar
