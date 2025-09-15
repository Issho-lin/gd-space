/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:56:09
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-20 14:30:43
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { useStyleStore } from '@store/style'
import { Empty } from '@components'
import { genHtml } from './tooltip'

const _LineChart: React.FC<{ chartData: any; subItemName?: string }> = ({
  chartData,
  subItemName,
}) => {
  const theme = useStyleStore((state) => state.theme)
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        padding: 0,
        formatter: (params: any[]) => {
          if (chartData?.type !== 'time') {
            return genHtml({
              title: params[0]?.name,
              items: params.map((item: any) => ({
                label: item.marker + item.seriesName,
                value: item.value,
                unit: chartData?.unit,
                lossRate:
                  chartData?.seriesData?.[item?.seriesIndex].analysisList?.[item?.dataIndex]
                    ?.lossRate,
              })),
            })
          } else {
            return genHtml({
              title: subItemName,
              items: params.map((item: any) => ({
                label:
                  item.marker +
                  chartData?.seriesData?.[item?.seriesIndex].analysisList?.[item?.dataIndex]?.xpos,
                value: item.value,
                unit: chartData?.unit,
                lossRate:
                  chartData?.seriesData?.[item?.seriesIndex].analysisList?.[item?.dataIndex]
                    ?.lossRate,
              })),
            })
          }
        },
      },
      grid: {
        left: '1%',
        right: '0',
        top: '10%',
        bottom: '3%',
        containLabel: true,
      },
      legend: {
        right: '0',
        top: '3%',
        icon: 'circle',
        width: '100%',
        textStyle: {
          color: theme === 'dark' ? '#ffffffcc' : '#403E3E',
          fontSize: 12,
        },
        itemWidth: 6,
        itemHeight: 6,
        itemGap: 10,
        itemStyle: {
          borderWidth: 0,
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: '#8EA9D6',
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(103, 160, 255, 0.48)',
            },
          },
          axisTick: {
            show: false,
          },
          // boundaryGap: false,
          data: chartData?.xData,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: chartData?.unit,
          nameTextStyle: {
            color: '#C1C1C1',
          },
          axisLabel: {
            show: true,
            color: '#8EA9D6',
            fontSize: 12,
          },
          axisLine: {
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
      series: chartData?.seriesData?.map((item: any) => {
        return {
          name: item.name,
          type: 'line',
          data: item.data,
          color: item.color,
          areaStyle: item?.areaColor ? { color: item?.areaColor } : null,
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 10,
          hoverAnimation: false,
          connectNulls: true,
          itemStyle: {
            normal: {
              // 拐点显示效果
              color: item.color,
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
          lineStyle: {
            width: 2,
          },
          emphasis: {
            areaStyle: item?.areaColor ? { color: item?.areaColor } : null,
          },
        }
      }),
    }
  }, [
    chartData?.seriesData,
    chartData?.type,
    chartData?.unit,
    chartData?.xData,
    subItemName,
    theme,
  ])
  return (
    <div style={{ width: '100%', height: 'calc(100vh - 360px)', marginTop: '30px' }}>
      {chartData?.xData?.length === 0 && <Empty />}
      {chartData?.xData?.length > 0 && <LineChart option={option} width={'100%'} height={'100%'} />}
    </div>
  )
}
export default _LineChart
