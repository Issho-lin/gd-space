/*
 * @Author: linqibin
 * @Date: 2022-01-21 11:42:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-22 17:43:33
 * @Description: 门禁概览-门禁使用统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import type { CoordType } from '@/api/community/access/overview'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'

const OpenStatis: React.FC<{
  data: CoordType
}> = ({ data }) => {
  const interval = useMemo(() => {
    if (Math.max(...data.yAxis) < 5) {
      return {
        interval: 1,
        min: 0,
        max: 5,
      }
    }
    return {}
  }, [data.yAxis])

  const theme = useStyleStore((state) => state.theme)

  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        text: '#ffffffc9',
        axisLine: '#264B97',
        splitLine: '#264B97',
        name: '#ffffff',
      }
    }
    return {
      text: '#C1C1C1',
      axisLine: 'rgba(103, 160, 255, 0.48)',
      splitLine: 'rgba(103, 160, 255, 0.48)',
      name: 'rgba(59, 59, 59, 1)',
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      grid: {
        left: '6%',
        right: '6%',
        top: '20%',
        bottom: '15%',
        containLabel: true,
      },
      color: ['#FF8626'],
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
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
            ],
          })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: color.text,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          // boundaryGap: false,
          data: data.xAxis,
          name: '小时',
          nameLocation: 'end',
          nameTextStyle: {
            color: color.text,
            fontSize: 12,
            padding: [30, 0, 0, 0],
            align: 'right',
            verticalAlign: 'top',
          },
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: color.text,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.splitLine,
              type: 'dashed',
            },
          },
          name: '使用次数',
          nameGap: 30,
          nameTextStyle: { color: color.name, fontSize: 12 },
          ...interval,
        },
      ],
      series: [
        {
          name: '使用人数',
          type: 'bar',
          barWidth: 10,
          data: data.yAxis,
          itemStyle: {
            borderRadius: [5, 5, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(138, 131, 237, 1)',
              },
              {
                offset: 1,
                color: 'rgba(79, 146, 250, 1)',
              },
            ]),
          },
        },
      ],
    }
  }, [data.xAxis, data.yAxis, interval, color])

  return <LineChart option={option} height="70%" />
}
export default OpenStatis
