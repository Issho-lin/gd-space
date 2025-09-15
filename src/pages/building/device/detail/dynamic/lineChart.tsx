import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useMemo } from 'react'
import dayjs from 'dayjs'
import { genHtml } from '@/components/charts/basicTooltip'
import { useColor } from './hook'

interface IProps {
  data: { name: string; value: number[] }[]
  xAxis: string[]
}

const AreaColor = ['97, 153, 246', '247, 131, 99', '108, 212, 229']

const _LineChart: React.FC<IProps> = ({ data = [], xAxis = [] }) => {
  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const { name } = params[0]
          const date = dayjs()
            .subtract(name > new Date().getHours() ? 1 : 0, 'day')
            .format('YYYY/MM/DD')
          return genHtml({
            title: `${date + ` ${params[0].name}:00`}`,
            items: params.map((item: any) => ({
              label: item.marker + item.seriesName,
              value: `${item.value}`,
            })),
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          boundaryGap: false,
          // data: new Array(24).fill(0).map((_, idx) => {
          //   const item = idx - 23 + new Date().getHours()
          //   return item < 0 ? item + 24 : item
          // }),
          data: xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '%',
          nameGap: 25,
          nameTextStyle: {
            color: color.nameText,
            fontSize: 12,
            align: 'right',
          },
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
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
      grid: {
        left: '2%',
        right: '2%',
        top: '18%',
        bottom: '8%',
        containLabel: true,
      },
      legend: {
        show: true,
        top: '0%',
        right: '10',
        textStyle: {
          color: color.legendText,
        },
        icon: 'circle',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 20,
        itemStyle: {
          normal: {
            borderWidth: 1,
          },
        },
      },
      series: data.map((item, index) => {
        const r = Math.floor(Math.random() * 255)
        const g = Math.floor(Math.random() * 255)
        const b = Math.floor(Math.random() * 255)
        console.log(AreaColor[index])
        const areaColor = AreaColor[index] ?? r + ',' + g + ',' + b
        return {
          name: item.name,
          type: 'line',
          smooth: true,
          showSymbol: false,
          symbolSize: 8,
          data: item.value,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(' + areaColor + ', 0.5)',
              },
              {
                offset: 1,
                color: 'rgba( ' + areaColor + ' , 0)',
              },
            ]),
          },
          itemStyle: {
            color: 'rgba(' + areaColor + ', 1)',
          },
          lineStyle: {
            color: 'rgba(' + areaColor + ', 1)',
          },
        }
      }),
    }
  }, [color, data, xAxis])
  return (
    <>
      <LineChart option={option} height="100%" width="100%" />
    </>
  )
}

export default _LineChart
