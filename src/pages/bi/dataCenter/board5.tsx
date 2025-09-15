/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-11 09:48:24
 * @Description: 设备离线排行TOP5
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import BarChart from './barChart'

const option = {
  color: ['#A9C3E4'],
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
    top: '20%',
    bottom: '5%',
    containLabel: true,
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
      interval: 20,
      max: 100,
      name: '离线率(%)',
      nameTextStyle: {
        color: '#8aa5c7',
      },
    },
  ],
  series: [
    {
      name: '设备离线率',
      type: 'bar',
      barWidth: 100,
      data: [26.49],
      color: '#25b4fb',
      showBackground: true,
      backgroundStyle: {
        color: 'rgba(180, 180, 180, 0.2)',
      },
      itemStyle: {
        normal: {
          label: {
            show: false, //开启显示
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
  return <BarChart option={option} />
}
export default Board5
