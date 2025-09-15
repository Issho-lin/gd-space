/*
 * @Author: linqibin
 * @Date: 2024-08-16 17:15:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-19 11:37:53
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  total?: number
  data?: { name: string; value: number; itemStyle: any }[]
  title: string
}
const Overdue: React.FC<IProps> = ({ data = [], title, total = 0 }) => {
  const option = useMemo(() => {
    return {
      legend: {
        show: true,
        data: data.map((item) => item.name),
        y: 'center',
        right: '30%',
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
          name: '逾期情况1',
          type: 'pie',
          radius: ['0', '43%'],
          center: ['20%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: () => `{value|${total}}\n{name|${title}}`,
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
          data: [
            {
              value: 1,
              itemStyle: { color: '#FFFFFF', shadowColor: 'rgba(0, 0, 0, 0.1)', shadowBlur: 5 },
            },
          ],
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          silent: true,
        },
        {
          name: '逾期情况',
          type: 'pie',
          radius: ['58%', '66%'],
          center: ['20%', '50%'],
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
          silent: true,
          data:
            data.length === 1
              ? [
                  ...data,
                  { value: 100 - data[0].value, name: '全部', itemStyle: { color: '#f6f6f6' } },
                ]
              : data,
        },
      ],
    }
  }, [data, title, total])

  return <PieChart option={option} height="100%" />
}
export default Overdue
