/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:44:44
 * @Description: 智慧停车
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import LineChart from '@/components/charts/line'
import { randomNumArr } from '@/utils/tool'

const option = {
  title: {
    text: '车流量统计',
    x: '3%',
    y: '3%',
    textStyle: {
      //标题文字设置
      fontSize: '100%',
      color: '#FFFFFF',
    },
  },
  grid: {
    left: '4%',
    right: '4%',
    top: '30%',
    bottom: '5%',
    containLabel: true,
  },
  color: ['#00edbb', '#ffdf5c'],
  textStyle: {
    fontSize: '95%',
  },
  legend: {
    textStyle: {
      color: '#92b1d8',
      padding: [0, 5, 0, 0],
      fontSize: 12,
    },
    right: '3%',
    y: '5%',
    itemWidth: 10,
    itemHeight: 10,
    data: ['今日', '昨日'],
    icon: 'circle',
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
        textStyle: {
          fontSize: 12,
          color: '#00B2F1',
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(0, 159, 217, 0.2)',
        },
      },
      axisTick: {
        show: false,
      },
      type: 'category',
      boundaryGap: false,
      data: ['0', '2', '4', '6', '8', '10', '12', '14', '16', '18', '20', '22'],
    },
  ],
  yAxis: [
    {
      axisLabel: {
        show: true,
        textStyle: {
          color: '#00B2F1',
          fontSize: 12,
        },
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
          color: 'rgba(0, 159, 217, 0.2)',
        },
      },
      nameTextStyle: { color: '#A9C3E4', fontSize: '95%' },
      type: 'value',
    },
  ],
  series: [
    {
      name: '今日',
      type: 'line',
      data: randomNumArr(1, 15, new Date().getHours() / 2),
    },
    {
      name: '昨日',
      type: 'line',
      data: [8, 1, 1, 5, 18, 17, 22, 17, 17, 22, 24, 13],
    },
  ],
}

const Board2: React.FC = () => {
  return <LineChart option={option} height="12.4vw" />
}
export default Board2
