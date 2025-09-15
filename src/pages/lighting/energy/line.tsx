/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:56:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-11 16:28:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'
import { Empty } from '@components'

const _LineChart: React.FC<{ seriesData: any; chartInfo: any }> = ({ seriesData, chartInfo }) => {
  const theme = useStyleStore((state) => state.theme)
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        padding: 0,
        formatter: (params: any[]) => {
          return genHtml({
            title: params[0]?.name,
            items: params.map((item: any) => ({
              label: item.marker + item.seriesName,
              value: item.value,
            })),
          })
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
        left: '8%',
        top: '3%',
        icon: 'circle',
        width: '10%',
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
          data: chartInfo.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：Kw.h',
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
      series: seriesData?.map((item: any) => {
        return {
          name: item.name,
          type: 'line',
          data: item.data,
          color: item.color,
          areaStyle: item?.areaColor ? { color: item?.areaColor } : null,
          smooth: item.smooth,
          symbol: 'circle',
          showSymbol: item.showSymbol,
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
  }, [chartInfo.xAxis, seriesData, theme])
  return (
    <div style={{ width: '100%', height: '100%' }}>
      {chartInfo?.xAxis?.length === 0 && (
        <div className={'noData'}>
          <Empty />
        </div>
      )}
      {chartInfo?.xAxis?.length !== 0 && (
        <LineChart option={option} width={'100%'} height={'100%'} />
      )}
    </div>
  )
}
export default _LineChart
