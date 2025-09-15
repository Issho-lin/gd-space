import { LineChart } from '@/components/charts'
import { useStyleStore } from '@store/style'
import * as echarts from 'echarts/core'
import { useMemo } from 'react'

interface IProps {
  xAxis: string[]
  data: {
    inBoundQty: number[]
    outBoundQty: number[]
  }
}

const Chart: React.FC<IProps> = ({ xAxis = [], data }) => {
  const theme = useStyleStore(state => state.theme)
  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        backgroundColor: 'rgba(0, 18, 74, 0.69)',
        ySplitLine: 'rgba(54, 102, 184, 0.26)',
        xAxisLabel: 'rgba(142, 169, 214, 1)',
        xAxisLine: 'rgba(54, 102, 184, 0.26)',
        yAxisLabel: 'rgba(255, 255, 255, 0.73)',
        legend: 'rgba(255, 255, 255, 0.73)'
      }
    }
    return {
      backgroundColor: 'rgba(242, 247, 251, 0.4)',
      ySplitLine: 'rgba(103, 160, 255, 0.48)',
      xAxisLabel: 'rgba(142, 169, 214, 1)',
      xAxisLine: 'rgba(103, 160, 255, 0.48)',
      yAxisLabel: 'rgba(0, 0, 0, 1)',
      yAxisLine: 'rgba(103, 160, 255, 0.48)',
      legend: '#333333'
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      backgroundColor: color.backgroundColor,
      tooltip: {
        trigger: 'axis',
        textStyle: {
          align: 'left',
        },
        // formatter: `${
        //   dayjs().format('YYYY/MM/DD') + ' {b}:00'
        // }<br />客流：<span style="color: #EA5532;font-weight: 600;">{c}人次</span>`,
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: '#7AB7F9',
            type: 'solid',
          },
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
            rotate: 45,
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
          data: xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: color.yAxisLine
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
      legend: [
        {
          data: ['入库数量', '出库数量'],
          x: 'center',
          bottom: 15,
          icon: 'circle',
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 40,
          textStyle: { color: color.legend }
        },
      ],
      color: ['#7AB7F9', '#F78363', '#9294F4', '#B1D782'],
      grid: {
        left: 24,
        right: 24,
        top: 30,
        bottom: 60,
        containLabel: true,
      },
      series: [
        {
          name: '入库数量',
          type: 'line',
          data: data.inBoundQty ?? [],
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(93, 156, 255, 0.5)',
              },
              {
                offset: 1,
                color: 'rgba(93, 156, 255, 0)',
              },
            ]),
          },
        },
        {
          name: '出库数量',
          type: 'line',
          data: data.outBoundQty ?? [],
        },
        // {
        //   name: '入库金额',
        //   type: 'line',
        //   data: randomNumArr(0, 100, 24),
        // },
        // {
        //   name: '出库金额',
        //   type: 'line',
        //   data: randomNumArr(0, 100, 24),
        // },
      ],
    }
  }, [data.inBoundQty, data.outBoundQty, xAxis, color])
  return (
    <>
      <LineChart option={option} height="393px" />
    </>
  )
}

export default Chart
