/*
 * @Author: linqibin
 * @Date: 2024-08-16 17:15:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-19 10:39:19
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PieChart from '@/components/charts/pie'
import { useMemo } from 'react'

interface IProps {
  data: number
  color: string
  title: string
}
const Rate: React.FC<IProps> = ({ data, color, title }) => {
  const option = useMemo(() => {
    return {
      title: {
        subtext: title,
        x: 'center',
        bottom: '5%',
      },
      series: [
        {
          name: '任务完成率1',
          type: 'pie',
          radius: ['0', '38%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: () => `{value|${data}%}\n{name|任务完成率}`,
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
          data: [{ value: 1, itemStyle: { color: 'transparent' } }],
          silent: true,
        },
        {
          name: '任务完成率',
          type: 'pie',
          radius: ['48%', '55%'],
          center: ['50%', '50%'],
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
          data: [
            { value: data, name: '待审核', itemStyle: { color, borderRadius: 10 } },
            { value: 100 - data, name: '全部', itemStyle: { color: '#f6f6f6' } },
          ],
        },
      ],
    }
  }, [color, data, title])

  return <PieChart option={option} height="calc(100% - 22px)" />
}
export default Rate
