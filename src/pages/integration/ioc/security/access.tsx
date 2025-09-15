/*
 * @Author: linqibin
 * @Date: 2023-02-06 09:32:28
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 09:21:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { cfz } from '@/components/charts/tool'
// import { randomNumArr } from '@/utils/uuid'
import * as echarts from 'echarts/core'
import { useMemo } from 'react'

interface IP {
  xAxis: string[]
  data: number[]
}

const AccessBar: React.FC<IP> = ({ xAxis, data }) => {
  const option = useMemo(() => {
    return {
      title: {
        text: '当日分时段人流趋势',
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
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: 'right',
          },
          min: 5,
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
          name: '人流',
          type: 'bar',
          barWidth: 8,
          // data: randomNumArr(5, 30, 11),
          data,
          showBackground: true,
          backgroundStyle: {
            color: '#171E4B',
            borderRadius: [5, 5, 0, 0],
          },
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#3984F9',
              },
              {
                offset: 1,
                color: '#6648FF',
              },
            ]),
            borderRadius: [5, 5, 0, 0],
          },
        },
      ],
    }
  }, [data, xAxis])
  return <BarChart option={option} height="calc(100% - 6vw)" />
}
export default AccessBar
