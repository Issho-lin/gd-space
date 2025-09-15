/*
 * @Author: linqibin
 * @Date: 2022-01-21 14:21:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-16 15:23:35
 * @Description: 门禁概览-开门方式统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useMemo } from 'react'
// import { OpenModes } from '@/assets/define/const'
import type { PieDataType } from '@/api/community/access/overview'
import { genHtml } from '@/components/charts/basicTooltip'
import { useStyleStore } from '@store/style'

const OpenType: React.FC<{
  data: PieDataType[]
  rate: string
  version?: number
}> = ({ data, rate, version }) => {
  // const total = useMemo(() => {
  //   return data?.reduce((cur, next) => cur + next.value, 0)
  // }, [data])

  // const percent = useMemo(() => {
  //   const per: any = {}
  //   data?.forEach((item) => {
  //     per[item.name] = Math.round((item.value / total) * 100 * 100) / 100 || 0
  //   })
  //   return per
  // }, [data, total])
  const theme = useStyleStore((state) => state.theme)

  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        text: '#ffffff',
        legend: '#ffffffc9',
      }
    }
    return {
      text: '#3C3C3C',
      legend: '#3C3C3C',
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        // formatter: (param: any) => {
        //   return param.marker + param.name + '：' + param.percent + '%'
        // },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            items: [
              {
                label: params.name,
                value: `${params.percent}%`,
                pointColor: params.color,
              },
            ],
          })
        },
      },
      legend: {
        y: 'center',
        left: version === 2 ? '62%' : '70%',
        orient: 'vertical',
        icon: 'circle',
        // itemGap: 0,
        itemWidth: 10,
        itemHeight: 10,
        height: '50%',
        textStyle: {
          fontSize: 12,
          // lineHeight: 16,
          color: color.legend,
        },
        // padding: [5, 0, 0, 0],
        // formatter: (name: any) => {
        //   const params = name + '\n' + percent[name] + '%'
        //   const tmp = params.split('\n')
        //   let res = '' + params
        //   for (const item of tmp) {
        //     res = res.replace(item, '')
        //   }
        //   return res + params
        // },
      },
      color: [
        '#7eacf7',
        '#EE683B',
        '#76E0A4',
        '#FFC53A',
        '#4B4AE3',
        '#A2A3F3',
        '#3CBFD5',
        '#3552B9',
      ],
      series: [
        {
          name: '',
          type: 'pie',
          radius: version === 2 ? ['57%', '75%'] : ['40%', '53%'],
          center: ['35%', '50%'],
          label: {
            position: 'center',
            formatter: `{per|${rate || '0%'}}\n{b|开门成功占比}`,
            rich: {
              per: {
                fontSize: 24,
                color: color.text,
                fontWeight: 600,
                lineHeight: 33,
              },
              b: {
                fontSize: 12,
                color: color.text,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: false,
          },
          data,
        },
      ],
    }
  }, [data, rate, color, version])

  return <Pie option={option} height={version === 2 ? '88.7%' : '303px'} />
}
export default OpenType
