/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:51:14
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-06 12:04:17
 * @Description: 工单趋势分析
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import { BarChart } from '@/components/charts'
import * as echarts from 'echarts/core'

const Order: React.FC = () => {
  const option = useMemo(() => {
    return {
      legend: {
        data: ['工单数量', '完成率'],
        x: 'right',
        top: '5%',
        itemWidth: 6,
        itemHeight: 6,
        itemGap: 20,
        icon: 'circle',
        textStyle: {
          color: '#FFFFFF',
        },
      },
      grid: {
        left: '4%',
        right: '8%',
        top: '25%',
        bottom: '15%',
        containLabel: true,
      },
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: '#FFFFFF',
          },
          axisLine: {
            lineStyle: {
              color: '#384D6B',
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          boundaryGap: false,
          data: [1, 2, 3, 4, 5, 6],
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
            },
          },
          name: '流量(次)',
          nameGap: 20,
          nameTextStyle: { color: '#FFFFFF', fontSize: 12 },
          // ...interval,
        },
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
            },
          },
          name: '完成率(%)',
          nameGap: 20,
          nameTextStyle: { color: '#FFFFFF', fontSize: 12 },
          // ...interval,
        },
      ],
      series: [
        {
          name: '工单数量',
          type: 'bar',
          barWidth: 5,
          data: [4, 5, 3, 6, 2],
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#41B1D8',
              },
              {
                offset: 1,
                color: '#76EEF4',
              },
            ]),
          },
        },
        {
          name: '完成率',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          data: [3, 2, 4, 5, 4],
          itemStyle: {
            color: '#E55E3F',
          },
        },
      ],
    }
  }, [])
  return <BarChart option={option} height="100%" />
}
export default Order
