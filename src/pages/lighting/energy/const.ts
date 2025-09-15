/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:30:13
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-07 15:52:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

const barColor = {
  type: 'linear',
  x: 0,
  y: 0,
  x2: 1,
  y2: 1,
  colorStops: [
    { offset: 0, color: '#8A83ED' },
    { offset: 1, color: '#4F92FA' },
  ],
  global: false, // 缺省为 false
}

const currentAreaColorColor = {
  type: 'linear',
  x: 0.5,
  y: 0,
  x2: 0.5,
  y2: 1,
  colorStops: [
    {
      offset: 0,
      color: '#5349DC', // 0% 处的颜色
    },
    {
      offset: 1,
      color: 'rgba(114,105,232,0.07)', // 100% 处的颜色
    },
  ],
  global: false, // 缺省为 false
}

const lastAreaColorColor = {
  type: 'linear',
  x: 0.5,
  y: 0,
  x2: 0.5,
  y2: 1,
  colorStops: [
    {
      offset: 0,
      color: '#2A6FDA', // 0% 处的颜色
    },
    {
      offset: 1,
      color: 'rgba(51,119,225,0.03)', // 100% 处的颜色
    },
  ],
  global: false, // 缺省为 false
}

export function useChart({
  trendData,
  yearData,
  moonData,
}: {
  trendData: any
  yearData: any
  moonData: any
}) {
  return [
    {
      key: 'trend',
      title: '趋势分析',
      type: 'bar',
      seriesData: [
        {
          name: '能耗',
          color: barColor,
          barWidth: trendData?.xData?.length < 40 ? 20 : 10,
          total: 0,
          data: trendData?.yData || [],
        },
      ],
      chartInfo: {
        yAxisUnit: 'Kw.h',
        xAxis: trendData?.xData || [],
      },
    },
    {
      key: 'year',
      title: '同比分析',
      type: 'line',
      seriesData: [
        {
          name: '本期',
          color: '#AEA9EF',
          total: 0,
          data: yearData?.currentYear || [],
          smooth: true,
          areaColor: currentAreaColorColor,
          showSymbol: false,
        },
        {
          name: '往期',
          color: '#90B4EB',
          total: 0,
          data: yearData?.lastYear || [],
          smooth: true,
          areaColor: lastAreaColorColor,
          showSymbol: false,
        },
      ],
      chartInfo: {
        yAxisUnit: 'Kw.h',
        xAxis: yearData?.xData || [],
      },
      xAxis: [],
      data: [],
    },
    {
      key: 'month',
      title: '环比分析',
      type: 'bar',
      seriesData: [
        {
          name: '本期',
          color: '#867EEA',
          barWidth: 6,
          total: 0,
          data: moonData?.currentEnergy || [],
        },
        {
          name: '往期',
          color: '#3CBFD5',
          barWidth: 6,
          total: 0,
          data: moonData?.lastTimeEnergy || [],
        },
      ],
      chartInfo: {
        yAxisUnit: 'K',
        xAxis: moonData?.xData || [],
      },
    },
  ]
}
