/*
 * @Author: linqibin
 * @Date: 2023-02-03 17:41:54
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 09:21:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useMemo } from 'react'
// import { randomNumArr } from '@/utils/uuid'
import { cfz } from '@/components/charts/tool'

interface IP {
  xAxis: string[]
  inFlow: number[]
  outFlow: number[]
}

const ParkLine: React.FC<IP> = ({ xAxis, inFlow, outFlow }) => {
  const option = useMemo(() => {
    return {
      title: {
        text: '当日分时段车流趋势',
        x: '8%',
        y: '5%',
        textStyle: {
          //标题文字设置
          fontSize: cfz(12),
          color: '#FFFFFF',
        },
      },
      tooltip: {
        trigger: 'axis',
      },
      color: ['#565FE3', '#3DCDFF'],
      legend: {
        textStyle: {
          color: '#92b1d8',
          padding: [0, 5, 0, 0],
          fontSize: cfz(12),
        },
        right: '3%',
        top: '18%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        data: ['出场', '进场'],
        icon: 'circle',
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: cfz(12),
            color: '#FFFFFF',
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#2B344C',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#2B344C',
            },
          },
          boundaryGap: false,
          // data: new Array(11).fill(0).map((_, idx) => idx),
          data: xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '次数',
          nameGap: cfz(25),
          min: 5,
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: 'right',
          },
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(12),
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#2B344C',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
              //   type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '10%',
        right: '10%',
        top: '35%',
        bottom: '8%',
        containLabel: true,
      },
      series: [
        {
          name: '进场',
          type: 'line',
          smooth: true,
          symbolSize: 0,
          // data: randomNumArr(5, 30, 11),
          data: inFlow,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(49, 98, 193, 1)',
              },
              {
                offset: 1,
                color: 'rgba(15, 28, 68, 0.91)',
              },
            ]),
          },
        },
        {
          name: '出场',
          type: 'line',
          smooth: true,
          symbolSize: 0,
          // data: randomNumArr(5, 30, 11),
          data: outFlow,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(61, 205, 255, 0.73)',
              },
              {
                offset: 1,
                color: 'rgba(15, 20, 56, 0.67)',
              },
            ]),
          },
        },
      ],
    }
  }, [inFlow, outFlow, xAxis])
  return (
    <>
      <LineChart option={option} height="calc(100% - 6vw)" />
    </>
  )
}

export default ParkLine
