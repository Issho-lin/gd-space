/*
 * @Author: liuyue
 * @Date: 2023-02-14 10:28:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 14:37:38
 * @Description: 集成系统-客流统计-进出口设备统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { Empty } from '@/components'
import { useMemo } from 'react'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const Pie: React.FC<{ data: any }> = ({ data }) => {
  const color = useColor()
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        // formatter: '{b} : {c} ({d}%)',
        padding: 0,
        formatter: (params: any) => {
          console.log(params)
          return genHtml({
            items: [{ label: params.name, value: `${params.value}（${params.percent}%）` }]
          })
        }
      },
      legend: {
        left: 'center',
        bottom: '5%',
        icon: 'circle',
        width: '100%',
        textStyle: {
          color: color.legend,
          fontSize: 14,
        },
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 20,
      },
      color: ['#71A8FD', '#6CD4E5', '#F78363', '#919AFE'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['36%', '56%'],
          center: ['50%', '50%'],
          label: {
            position: 'outside',
            formatter: '{per|{d}}{u|%}',
            rich: {
              per: {
                fontSize: 22,
                color: color.yAxisLabel,
                fontWeight: 400,
                lineHeight: 26,
              },
              u: {
                fontSize: 12,
                color: color.yAxisLabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: true,
            lineStyle: {
              color: '#E1E7F7',
            },
          },
          data: data,
        },
      ],
    }
  }, [data, color])
  return (
    <>
      {!data?.length ? (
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
        <BarChart option={option} height="100%" />
      )}
    </>
  )
}

export default Pie
