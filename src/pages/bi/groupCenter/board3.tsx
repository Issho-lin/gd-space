/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:44:53
 * @Description: 智慧门禁
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import BarChart from '@/components/charts/bar'
import { randomNumArr } from '@/utils/tool'

const xData = new Array(24).fill(0).map((_item, index) => index)
// const current = new Date().getHours()
// const xData = [...timeArr.splice(current + 1, 23), ...timeArr.splice(0, current + 1)]
const option = {
  title: {
    text: '人流峰值统计(数量/次)',
    x: '3%',
    y: '3%',
    textStyle: {
      //标题文字设置
      fontSize: '100%',
      color: '#FFFFFF',
    },
  },
  tooltip: {
    trigger: 'axis',
    textStyle: {
      align: 'left',
    },
  },
  legend: {
    right: '3%',
    width: '55%',
    data: ['手机', '人脸', 'AI', '刷卡', '其他'],
    icon: 'circle',
    textStyle: {
      color: '#A9C3E4',
    },
    itemWidth: 10,
    itemHeight: 10,
  },
  xAxis: {
    name: '(时)',
    nameTextStyle: { color: '#00B2F1' },
    data: xData,
    splitLine: {
      show: false,
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(0, 159, 217, 0.2)',
      },
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      interval: 1,
      textStyle: {
        fontSize: 12,
        color: '#00B2F1',
      },
    },
  },
  yAxis: {
    splitLine: {
      show: true,
      lineStyle: {
        color: 'rgba(0, 159, 217, 0.2)',
      },
    },
    axisLine: {
      lineStyle: {
        color: 'rgba(0, 159, 217, 0.2)',
      },
    },
    axisLabel: {
      textStyle: {
        fontSize: 12,
        color: '#00B2F1',
      },
    },
    axisTick: {
      show: false,
    },
  },
  grid: {
    left: '3%',
    right: '10%',
    top: '35%',
    bottom: '5%',
    containLabel: true,
  },
  series: [
    {
      name: '手机',
      type: 'bar',
      barWidth: 10,
      stack: '开门方式',
      data: randomNumArr(0, 100, 24),
      itemStyle: {
        normal: {
          color: '#00B2FB',
        },
      },
    },
    {
      name: '人脸',
      type: 'bar',
      barWidth: 10,
      stack: '开门方式',
      data: randomNumArr(0, 20, 24),
      itemStyle: {
        normal: {
          color: '#A97CFA',
        },
      },
    },
    {
      name: 'AI',
      type: 'bar',
      barWidth: 10,
      stack: '开门方式',
      data: randomNumArr(0, 100, 24),
      itemStyle: {
        normal: {
          color: '#FF7086',
        },
      },
    },
    {
      name: '刷卡',
      type: 'bar',
      barWidth: 10,
      stack: '开门方式',
      data: randomNumArr(0, 20, 24),
      itemStyle: {
        normal: {
          color: '#FFDF5C',
        },
      },
    },
    {
      name: '其他',
      type: 'bar',
      barWidth: 10,
      stack: '开门方式',
      data: randomNumArr(0, 50, 24),
      itemStyle: {
        normal: {
          color: '#00FFFE',
        },
      },
    },
  ],
}

const Board3: React.FC = () => {
  return <BarChart option={option} height="12.4vw" />
}
export default Board3
