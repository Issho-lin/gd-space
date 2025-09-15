/*
 * @Author: linqibin
 * @Date: 2023-01-09 09:16:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-08 09:33:06
 * @Description: 集成系统-客流统计-实时客流数据
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useEffect, useMemo } from 'react'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { genHtml } from '@/components/charts/basicTooltip'
import { useColor } from './hook'

const Current: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const {
    Flow: { useCurrentFlowApi },
  } = useApi('Integration')
  const { fetchCurrentFlow, curFlow } = useCurrentFlowApi()

  useEffect(() => {
    if (projectId) {
      fetchCurrentFlow({ projectId })
    }
  }, [fetchCurrentFlow, projectId])

  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        // formatter: `${
        //   dayjs().format('YYYY/MM/DD') + ' {b}:00'
        // }<br />客流：<span style="color: #EA5532;font-weight: 600;">{c}人次</span>`,
        // axisPointer: {
        //   type: 'line',
        //   lineStyle: {
        //     color: '#7AB7F9',
        //     type: 'solid',
        //   },
        // },
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const { seriesName, name, value, marker } = params[0]
          return genHtml({
            title: `${dayjs().format('YYYY/MM/DD') + ` ${name}:00`}`,
            items: [
              {
                label: marker + seriesName,
                value: `${value}人次`,
              },
            ],
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          boundaryGap: false,
          data: curFlow.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：人次',
          nameGap: 25,
          minInterval: 1,
          // splitNumber: 5,
          nameTextStyle: {
            color: color.nameText,
            fontSize: 12,
            align: 'left',
          },
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '2%',
        right: '2%',
        top: '18%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '客流',
          type: 'line',
          smooth: true,
          symbolSize: 8,
          data: curFlow.yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(42, 53, 218, 1)',
              },
              {
                offset: 1,
                color: 'rgba(76, 133, 223, 0.5)',
              },
            ]),
          },
          itemStyle: {
            color: '#5D9CFF',
          },
          lineStyle: {
            color: 'transparent',
          },
        },
      ],
    }
  }, [curFlow.xAxis, curFlow.yAxis, color])
  return (
    <>
      <LineChart option={option} height="92%" />
    </>
  )
}

export default Current
