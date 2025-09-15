/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:46:03
 * @Description: 异常排行
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import * as echarts from 'echarts/core'
import BarChart from '@/components/charts/bar'

const option = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      // 坐标轴指示器，坐标轴触发有效
      type: 'shadow', // 默认为直线，可选为：'line' | 'shadow'
    },
  },
  grid: {
    left: '5%',
    right: '6%',
    top: '35%',
    bottom: '5%',
    containLabel: true,
  },
  legend: {
    data: ['离线率', '异常率'],
    textStyle: {
      color: '#92b1d8',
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
      data: ['深圳金海湾花园'],
      // boundaryGap: false,//坐标轴两边留白策略，类目轴和非类目轴的设置和表现不一样,设置false x轴与网格线对齐
      axisTick: {
        alignWithLabel: true,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(169, 195, 228, 0.1)',
        },
      },
      axisLabel: {
        textStyle: {
          color: '#A9C3E4', //坐标值得具体的颜色
          fontSize: '95%',
        },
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
        lineStyle: {
          color: 'rgba(169, 195, 228, 0.1)',
        },
      },
      axisLabel: {
        textStyle: {
          color: '#A9C3E4', //坐标值得具体的颜色
          fontSize: '95%',
        },
      },
      axisLine: {
        lineStyle: {
          color: '#016ab1',
        },
      },
      min: 0,
      max: 100,
      interval: 20,
      name: '离线率(%)',
      nameTextStyle: {
        color: '#8aa5c7',
      },
    },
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
        lineStyle: {
          color: '#016ab1',
        },
      },
      min: 0,
      max: 100,
      interval: 20,
      name: '异常率(%)',
      nameTextStyle: {
        color: '#8aa5c7',
      },
    },
  ],
  series: [
    {
      name: '离线率',
      type: 'bar',
      barWidth: 20,
      data: [10],
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: '#3EFFFE',
        },
        {
          offset: 1,
          color: '#25B4FB',
        },
      ]),
      itemStyle: {
        normal: {
          label: {
            show: true, //开启显示
            position: 'top', //在上方显示,
            textStyle: {
              //数值样式
              color: '#adadb1',
              fontSize: '95%',
            },
          },
        },
      },
    },
    {
      name: '异常率',
      type: 'bar',
      barWidth: 20,
      data: [40],
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: '#FDAFB6',
        },
        {
          offset: 1,
          color: '#FF4D64',
        },
      ]),
      itemStyle: {
        normal: {
          label: {
            show: true, //开启显示
            position: 'top', //在上方显示,
            textStyle: {
              //数值样式
              color: '#adadb1',
              fontSize: '95%',
            },
          },
        },
      },
    },
  ],
}

const Board5: React.FC = () => {
  return <BarChart option={option} height="12.4vw" />
}
export default Board5
