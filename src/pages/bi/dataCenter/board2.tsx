/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-21 18:45:37
 * @Description: 智慧运维
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import * as echarts from 'echarts/core'
import BarChart from './barChart'
import styles from './board2.vw.module.less'

export const option = {
  title: {
    text: '项目异常情况',
    x: '0',
    y: '2%',
    textStyle: {
      //标题文字设置
      fontSize: '100%',
      color: '#FFFFFF',
    },
  },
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
    top: innerWidth <= 1280 ? '40%' : '35%',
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
      minInterval: 1,
      name: '异常设备数',
      nameTextStyle: {
        color: '#8aa5c7',
        fontSize: innerWidth <= 1280 ? 10 : 12,
      },
    },
  ],
  series: [
    {
      name: '异常设备数',
      type: 'bar',
      barWidth: 20,
      data: [1],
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
  ],
}

const Board2: React.FC = () => {
  return (
    <div className={styles.board2}>
      <ul className={styles.list}>
        <li>
          <span>总设备量</span>
          <i>159</i>
        </li>
        <li>
          <span>在线设备</span>
          <i>120</i>
        </li>
        <li>
          <span>异常设备</span>
          <i>0</i>
        </li>
        <li>
          <span>离线设备</span>
          <i>39</i>
        </li>
      </ul>
      <BarChart option={option} />
    </div>
  )
}
export default Board2
