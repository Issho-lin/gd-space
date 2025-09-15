/*
 * @Author: linqibin
 * @Date: 2021-12-23 16:04:14
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-26 11:56:23
 * @Description: 能耗统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import * as echarts from 'echarts/core'
import { BarChart } from '@/components/charts'

const option = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
  },
  grid: {
    left: '5%',
    right: '10%',
    top: '20%',
    bottom: '5%',
    containLabel: true,
  },
  legend: {
    right: '3%',
    data: ['一栋照明', '二栋照明', '三栋照明'],
    textStyle: {
      color: '#8aa5c7',
      padding: [0, 5, 0, 0],
      fontSize: 12,
    },
    itemWidth: 10,
    itemHeight: 10,
    icon: 'circle',
  },
  xAxis: [
    {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      name: '月份',
      nameTextStyle: {
        color: '#8aa5c7',
      },
      splitLine: {
        show: false,
      },
      axisLabel: {
        textStyle: {
          color: '#9B9A9A',
          fontSize: '95%',
        },
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#016ab1',
        },
      },
    },
  ],
  yAxis: [
    {
      type: 'value',
      splitLine: {
        show: false,
      },
      axisLabel: {
        textStyle: {
          color: '#A9C3E4', //坐标值得具体的颜色
          fontSize: '95%',
        },
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#016ab1',
        },
      },
      name: '电量(kW·h)',
      nameTextStyle: {
        color: '#8aa5c7',
      },
    },
  ],
  series: [
    {
      name: '一栋照明',
      type: 'bar',
      barWidth: 14,
      barGap: 0,
      data: [60, 90, 75, 70, 110, 120],
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: '#F85C29',
        },
        {
          offset: 1,
          color: '#FCA04A',
        },
      ]),
      itemStyle: {
        normal: {
          label: {
            show: false,
          },
        },
      },
    },
    {
      name: '二栋照明',
      type: 'bar',
      barWidth: 14,
      barGap: 0,
      data: [90, 110, 120, 100, 145, 170],
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: '#70FEE1',
        },
        {
          offset: 1,
          color: '#00CBEB',
        },
      ]),
      itemStyle: {
        normal: {
          label: {
            show: false,
          },
        },
      },
    },
    {
      name: '三栋照明',
      type: 'bar',
      barWidth: 14,
      barGap: 0,
      data: [80, 50, 90, 110, 150, 140],
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: '#0056FD',
        },
        {
          offset: 1,
          color: '#17A3FA',
        },
      ]),
      itemStyle: {
        normal: {
          label: {
            show: false,
          },
        },
      },
    },
  ],
}

const Board7: React.FC = () => {
  return (
    <div style={{ width: '98%', margin: 'auto' }}>
      <BarChart option={option} height="12.4vw" />
    </div>
  )
}
export default Board7
