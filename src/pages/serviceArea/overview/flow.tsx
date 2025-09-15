/*
 * @Author: linqibin
 * @Date: 2022-02-21 09:02:00
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-10 14:39:23
 * @Description: 车辆流量趋势
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
// import { randomNumArr } from '@/utils/uuid'
import Tabs from '@/pages/community/park/overview/tabs'
import { useApi } from '@/hooks'
import { cfz } from '@/components/charts/tool'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'

export const tabs = [
  {
    value: 1,
    label: '今日',
  },
  {
    value: 2,
    label: '近7天',
  },
  {
    value: 3,
    label: '近30天',
  },
]

const ParkFlowLine: React.FC = () => {
  const { useServiceAreaOverviewApi } = useApi('ServiceArea')
  const { getCarTrafficStatistics, trafficFlow } = useServiceAreaOverviewApi()

  const [type, setType] = useState(1)

  useEffect(() => {
    getCarTrafficStatistics({ trafficType: type })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type])

  const data = useMemo(() => {
    const inFlow: number[] = []
    const outFlow: number[] = []
    const xAxis = trafficFlow.inFlow?.map((item, index) => {
      if (type !== 0 || (!isNaN(+item.xpos) && +item.xpos <= new Date().getHours())) {
        inFlow.push(item.flow)
        outFlow.push(trafficFlow.outFlow?.[index]?.flow)
      }
      return item.xpos
    })
    return {
      xAxis,
      inFlow,
      outFlow,
    }
  }, [trafficFlow.inFlow, trafficFlow.outFlow, type])

  const Max = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4) : 4
  }, [])

  const Interval = useCallback((v) => {
    return v ? (Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1) : 1
  }, [])

  const theme = useStyleStore((state) => state.theme)

  const legendColor = useMemo(() => {
    return theme === 'dark' ? '#ffffffc9' : '#403E3E'
  }, [theme])

  const option = useMemo(() => {
    return {
      grid: {
        left: '32px',
        right: '6%',
        top: '24%',
        bottom: '20%',
        containLabel: true,
      },
      // color: ['#2972E6', '#4749C7'],
      textStyle: {
        fontSize: '95%',
      },
      legend: {
        textStyle: {
          color: legendColor,
          fontSize: 14,
        },
        bottom: '5%',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 60,
        data: ['出口流量', '入口流量'],
        icon: 'circle',
      },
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
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: '#C3C3C3',
            // rotate: type === 2 ? 45 : 0,
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          boundaryGap: false,
          name: type === 0 ? '小时' : '',
          nameLocation: 'end',
          nameTextStyle: {
            color: '#C3C3C3',
            fontSize: 12,
            padding: [30, 0, 0, 0],
            align: 'right',
            verticalAlign: 'top',
          },
          data: data.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#C3C3C3',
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
          name: '数量（次）',
          nameGap: 30,
          nameTextStyle: { color: '#C3C3C3', fontSize: 12 },
          scale: true,
          splitNumber: 4,
          max: Max([...data?.inFlow, ...data?.outFlow]),
          interval: Interval([...data?.inFlow, ...data?.outFlow]),
        },
      ],
      series: [
        {
          name: '出口流量',
          type: 'line',
          data: data.outFlow,
          showSymbol: false,
          showAllSymbol: true,
          symbol: 'circle',
          symbolSize: cfz(9),
          itemStyle: {
            normal: {
              color: '#5D9CFF',
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#2A6FDA',
              },
              {
                offset: 1,
                color: 'rgba(51,119,225,0.03) ',
              },
            ]),
          },
        },
        {
          name: '入口流量',
          type: 'line',
          showSymbol: false,
          showAllSymbol: true,
          symbol: 'circle',
          symbolSize: cfz(9),
          itemStyle: {
            normal: {
              color: '#7269E8',
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
          data: data.inFlow,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#5349DC',
              },
              {
                offset: 1,
                color: 'rgba(114,105,232,0.07)',
              },
            ]),
          },
        },
      ],
    }
  }, [Interval, Max, data.inFlow, data.outFlow, data.xAxis, legendColor, type])

  return (
    <>
      <Tabs
        data={tabs}
        defaultValue={1}
        onChange={setType}
        style={{ top: 28, right: 24 }}
        version={2}
      />
      <LineChart option={option} height={'90%'} />
    </>
  )
}
export default ParkFlowLine
