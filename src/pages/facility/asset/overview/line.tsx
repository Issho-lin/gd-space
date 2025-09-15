/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:56:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 14:50:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { Empty } from '@/components'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const areaColorColor1 = {
  type: 'linear',
  x: 0.5,
  y: 0,
  x2: 0.5,
  y2: 1,
  colorStops: [
    {
      offset: 0,
      color: 'rgba(48, 141, 253, 1)', // 0% 处的颜色
    },
    {
      offset: 1,
      color: 'rgba(48, 141, 253, 0)', // 100% 处的颜色
    },
  ],
  global: false, // 缺省为 false
}

const areaColorColor2 = {
  type: 'linear',
  x: 0.5,
  y: 0,
  x2: 0.5,
  y2: 1,
  colorStops: [
    {
      offset: 0,
      color: 'rgba(110, 121, 229, 1)', // 0% 处的颜色
    },
    {
      offset: 1,
      color: 'rgba(110, 121, 229, 0)', // 100% 处的颜色
    },
  ],
  global: false, // 缺省为 false
}

const colorList = ['#308DFD', '#7978FF']
const areaColorList = [areaColorColor1, areaColorColor2]

const _LineChart: React.FC<{ data: any }> = ({ data }) => {
  const color = useColor()
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        padding: 0,
        formatter: (params) => {
          console.log(params)
          return genHtml({
            title: params[0].name,
            items: params.map((item: any) => ({
              label: item.marker + item.seriesName,
              value: item.value
            }))
          })
        }
      },
      grid: {
        left: '3%',
        right: '0%',
        top: '16%',
        bottom: '10%',
        containLabel: true,
      },
      legend: {
        left: 'center',
        bottom: '0',
        icon: 'circle',
        width: '100%',
        textStyle: {
          color: color.legend,
          fontSize: 14,
        },
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 20,
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
          },
          axisLine: {
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          boundaryGap: false,
          data: data?.dateList,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '',
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
        },
      ],
      series: data?.rateList?.map((item: any, index: number) => {
        return {
          name: item.name,
          type: 'line',
          data: item.data,
          color: colorList[index % 2],
          areaStyle: { color: areaColorList[index % 2] },
          smooth: false,

          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 10,
          hoverAnimation: false,
          connectNulls: true,
          itemStyle: {
            normal: {
              // 拐点显示效果
              color: colorList[index % 2],
              borderColor: '#ffffff',
              borderWidth: 2,
            },
          },
          lineStyle: {
            width: 2,
          },
          emphasis: {
            areaStyle: { color: areaColorList[index % 2] },
          },
        }
      }),
    }
  }, [data?.dateList, data?.rateList, color])
  return (
    <>
      {!data?.dateList || !data?.rateList || data?.rateList.length === 0 ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
          }}
        >
          <Empty />
        </div>
      ) : (
        <LineChart option={option} width={'100%'} height={'100%'} />
      )}
    </>
  )
}
export default _LineChart
