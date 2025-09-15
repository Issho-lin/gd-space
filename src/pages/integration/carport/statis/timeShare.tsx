/*
 * @Author: linqibin
 * @Date: 2023-01-16 11:20:33
 * @LastEditors: linqibin
 * @LastEditTime: 2023-01-16 14:14:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { LineChart } from '@/components/charts'
import { useMemo } from 'react'
import { randomNumArr } from '@/utils/tool'

const TimeShare: React.FC = () => {
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        textStyle: {
          align: 'left',
        },
        formatter: '{b}<br />剩余车位：<span style="color:#3C3C3C;font-weight:600;">{c}</span>',
        axisPointer: {
          type: 'line',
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
          boundaryGap: false,
          data: new Array(11).fill(0).map((_, idx) => idx),
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '数量（次）',
          nameGap: 25,
          nameTextStyle: {
            color: '#C1C1C1',
            fontSize: 12,
          },
          axisLabel: {
            show: true,
            color: '#A2A2A2',
            fontSize: 12,
          },
          axisLine: {
            show: false,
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
        left: '6%',
        right: '6%',
        top: '18%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '剩余车位',
          type: 'line',
          symbolSize: 7,
          data: randomNumArr(5, 30, 11),
          areaStyle: {
            color: 'rgba(156, 188, 239, 0.5)',
          },
          itemStyle: {
            color: '#5D9CFF',
          },
          lineStyle: {
            color: '#7EACF5',
          },
        },
      ],
    }
  }, [])
  return (
    <>
      <LineChart option={option} height="90%" />
    </>
  )
}

export default TimeShare
