/*
 * @Author: linqibin
 * @Date: 2024-08-16 17:15:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-19 11:35:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data?: {
    name: string
    value: number
    itemStyle: { color: string }
  }[]
  total?: number
}

const Plan: React.FC<IProps> = ({ data = [], total = 0 }) => {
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
        right: '25%',
        orient: 'vertical',
        itemWidth: 12,
        itemHeight: 12,
        icon: 'rect',
        itemGap: 20,
        formatter: (name) => {
          const value = data.find((item) => item.name === name)?.value
          return `{name|${name}} {value|${value}}`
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
            name: {
              fontSize: 12,
              color: '#424242',
            },
          },
        },
      },
      series: [
        {
          name: '抄表记录1',
          type: 'pie',
          radius: ['0', '42%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: () => `{value|${total}}\n{name|记录总数}`,
            rich: {
              value: {
                fontSize: 20,
                color: '#060606',
                fontWeight: 'bold',
                padding: [0, 0, 4, 0],
                fontFamily: 'Arial',
              },
              name: {
                fontSize: 12,
                color: 'rgba(66, 66, 66, 0.6)',
              },
            },
          },
          labelLine: {
            show: false,
            length: 30,
          },
          data: [{ value: 1, itemStyle: { color: '#f6f6f6' } }],
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          silent: true,
        },
        {
          name: '抄表记录',
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['35%', '50%'],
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
  }, [total, data])
  return <PieChart option={option} height="calc(100% - 48px)" />
}
export default Plan
