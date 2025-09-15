/*
 * @Author: linqibin
 * @Date: 2025-03-31 15:02:54
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-16 14:58:00
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data?: {
    name: string
    value: number
    itemStyle: { color: string }
  }[]
}

const Type: React.FC<IProps> = ({ data = [] }) => {
  const total = useMemo(() => {
    return data.reduce((a, b) => a + b.value, 0)
  }, [data])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          return (
            params.marker +
            params.name +
            '：' +
            `<span>${params.value}</span>&nbsp;&nbsp;<span>${params.percent}%</span>`
          )
        },
      },
      legend: {
        show: true,
        data: data.map((item) => item.name),
        y: 'center',
        right: '20%',
        orient: 'vertical',
        itemWidth: 12,
        itemHeight: 12,
        icon: 'rect',
        itemGap: 20,
        formatter: (name) => {
          const value = data.find((item) => item.name === name)?.value
          return `{name|${name}} {value|${value}} {percent|${
            total ? Number(Number(((value as number) / total) * 100).toFixed(2)) : 0
          }%}`
        },
        textStyle: {
          rich: {
            value: {
              fontSize: 15,
              color: '#060606',
              fontWeight: 'bold',
              padding: [0, 0, 0, 14],
              fontFamily: 'Arial',
            },
            percent: {
              fontSize: 15,
              color: '#e95532',
              fontWeight: 'bold',
              padding: [0, 0, 0, 14],
              fontFamily: 'Arial',
            },
            name: {
              fontSize: 12,
              color: '#424242',
            },
          },
        },
      },
      series: [
        {
          name: '任务',
          type: 'pie',
          radius: ['0%', '76%'],
          center: ['40%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
            length: 30,
          },
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          data,
        },
      ],
    }
  }, [data, total])
  return <PieChart option={option} height="calc(100% - 36px)" />
}
export default Type
