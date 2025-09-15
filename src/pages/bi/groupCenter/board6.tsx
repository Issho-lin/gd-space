/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:07:20
 * @Description: 视频任务
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import * as echarts from 'echarts/core'
import LiquidChart from '@/components/charts/liquid'
import { cfz } from '@/components/charts/tool'
import styles from './board6.vw.module.less'

const value1 = 0.5
const value2 = 0

const option1 = {
  title: [
    {
      text: '{a|' + (value1 * 100).toFixed(0) + '}{c|%}\n{b|任务完成率}',
      left: '49%',
      top: '35%',
      textAlign: 'center',
      textStyle: {
        rich: {
          a: {
            fontSize: cfz(28),
            fontWeight: '400',
            color: '#ffffff',
            textAlign: 'center',
            textBorderColor: 'rgba(0, 0, 0, 0)',
            textShadowColor: '#000',
            textShadowBlur: '0',
            textShadowOffsetX: 0,
            textShadowOffsetY: 1,
          },
          b: {
            fontSize: cfz(14),
            color: '#ffffff',
            padding: [5, 0],
          },
          c: {
            fontSize: cfz(14),
            color: '#ffffff',
          },
        },
      },
    },
  ],
  polar: {
    radius: ['73%', '70%'],
    center: ['50%', '50%'],
  },
  angleAxis: {
    max: 100,
    clockwise: false,
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      show: false,
    },
    splitLine: {
      show: false,
    },
  },
  radiusAxis: {
    type: 'category',
    show: true,
    axisLabel: {
      show: false,
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  series: [
    {
      type: 'liquidFill',
      radius: '70%',
      backgroundStyle: {
        borderWidth: 1,
        color: 'transparent',
      },
      label: {
        show: false,
      },
      outline: {
        show: true,
        itemStyle: {
          borderWidth: 0,
        },
        borderDistance: 0,
      },
      data: [
        value1,
        {
          value: value1 - 0.05,
          direction: 'left',
        },
      ],
      color: [
        new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
          {
            offset: 0,
            color: '#324791',
          },
          {
            offset: 1,
            color: '#449090',
          },
        ]),
        new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
          {
            offset: 0,
            color: '#324791',
          },
          {
            offset: 1,
            color: '#449090',
          },
        ]),
      ],
    },
    {
      name: '',
      type: 'bar',
      roundCap: true,
      z: 2,
      showBackground: true,
      backgroundStyle: {
        color: '#15181e',
      },
      data: [100],
      coordinateSystem: 'polar',
      itemStyle: {
        normal: {
          color: new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
            {
              offset: 0,
              color: '#5acef2',
            },
            {
              offset: 0.7,
              color: '#5073fb',
            },
            {
              offset: 1,
              color: '#6ae8d8',
            },
          ]),
        },
      },
    },
  ],
}

const option2 = {
  title: [
    {
      text: '{a|' + (value2 * 100).toFixed(0) + '}\n{b|未处理异常}',
      left: '48%',
      top: '35%',
      textAlign: 'center',
      textStyle: {
        rich: {
          a: {
            fontSize: cfz(28),
            fontWeight: '400',
            color: '#ffffff',
            textAlign: 'center',
            textBorderColor: 'rgba(0, 0, 0, 0)',
            textShadowColor: '#000',
            textShadowBlur: '0',
            textShadowOffsetX: 0,
            textShadowOffsetY: 1,
          },
          b: {
            fontSize: cfz(14),
            color: '#ffffff',
            padding: [5, 0],
          },
        },
      },
    },
  ],
  polar: {
    radius: ['73%', '70%'],
    center: ['50%', '50%'],
  },
  angleAxis: {
    max: 100,
    clockwise: false,
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      show: false,
    },
    splitLine: {
      show: false,
    },
  },
  radiusAxis: {
    type: 'category',
    show: true,
    axisLabel: {
      show: false,
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  },
  series: [
    {
      type: 'liquidFill',
      radius: '70%',
      backgroundStyle: {
        borderWidth: 1,
        color: 'transparent',
      },
      label: {
        show: false,
      },
      outline: {
        show: true,
        itemStyle: {
          borderWidth: 0,
        },
        borderDistance: 0,
      },
      data: [
        value2,
        {
          value: value2 - 0.05,
          direction: 'left',
        },
      ],
      color: [
        new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
          {
            offset: 0,
            color: '#8e5139',
          },
          {
            offset: 1,
            color: '#94802b',
          },
        ]),
        new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
          {
            offset: 0,
            color: '#8e5139',
          },
          {
            offset: 1,
            color: '#94802b',
          },
        ]),
      ],
    },
    {
      name: '',
      type: 'bar',
      roundCap: true,
      z: 2,
      showBackground: true,
      backgroundStyle: {
        color: '#15181e',
      },
      data: [100],
      coordinateSystem: 'polar',
      itemStyle: {
        normal: {
          color: new echarts.graphic.LinearGradient(0, 0, 0.5, 1, [
            {
              offset: 0,
              color: '#eda244',
            },
            {
              offset: 0.7,
              color: '#f88c54',
            },
            {
              offset: 1,
              color: '#e6e02d',
            },
          ]),
        },
      },
    },
  ],
}

const Board6: React.FC = () => {
  return (
    <>
      <ul className={styles.list}>
        <li>
          <span>今日任务数</span>
          <i>28</i>
        </li>
        <li>
          <span>发现异常</span>
          <i>0</i>
        </li>
        <li>
          <span>已处理异常</span>
          <i>0</i>
        </li>
      </ul>
      <div className={styles.charts}>
        <LiquidChart option={option1} height="9.38vw" />
        <LiquidChart option={option2} height="9.38vw" />
      </div>
    </>
  )
}
export default Board6
