/*
 * @Author: linqibin
 * @Date: 2022-01-21 15:55:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 09:29:55
 * @Description: 门禁概览-人流画像
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useMemo } from 'react'
import { Pie } from '@/components/charts'
import { colors } from './const'
import Color from '@/utils/color'
import { useResize } from '@/hooks'
import { Empty } from '@/components'
import type { PieDataType } from '@/api/community/access/overview'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'

const FlowPortrait: React.FC<{
  data: {
    people: PieDataType[]
    other: PieDataType[]
  }
  version?: number
}> = ({ data: { people, other }, version = 1 }) => {
  const total = useMemo(() => {
    return people.reduce((cur, next) => cur + next.value, 0)
  }, [people])

  const values = useMemo(() => {
    const tmp: any = {}
    people.forEach((item) => {
      tmp[item.name] = {
        percent: Math.round((item.value / total) * 100 * 100) / 100 || 0,
        value: item.value,
      }
    })
    return tmp
  }, [people, total])

  const [size] = useResize()

  const theme = useStyleStore((state) => state.theme)

  const colorMap = useMemo(() => {
    if (theme === 'dark') {
      return {
        legend: '#ffffffc9',
        text: '#ffffffc9',
      }
    }
    return {
      legend: '#403E3E',
      text: '#403E3E',
    }
  }, [theme])

  const othersLegend = useMemo(() => {
    return size < 1700
      ? []
      : [
          {
            name: '临时人员构成',
            icon: 'none',
          },
        ]
  }, [size])

  const otherTitle = useMemo(() => {
    return size < 1700
      ? [
          {
            data: [
              {
                name: '临时人员构成',
                icon: 'none',
              },
            ],
            selectedMode: false,
            top: 270,
            left: '0',
          },
        ]
      : []
  }, [size])

  const option = useMemo(() => {
    return {
      tooltip: {
        // trigger: 'item',
        // formatter: (param: any) => {
        //   return (
        //     param.marker +
        //     param.name +
        //     '：' +
        //     `<span>${param.value}</span>&nbsp;&nbsp;<span>${param.percent}%</span>`
        //   )
        // },
        // textStyle: {
        //   fontSize: 14,
        //   color: '#403E3E',
        //   rich: {
        //     v: {
        //       width: size <= 1360 ? 35 : 40,
        //       fontSize: 14,
        //       align: 'center',
        //     },
        //   },
        // },
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            items: [
              {
                label: params.name,
                value: `${params.value}&nbsp;&nbsp;${params.percent}%`,
                pointColor: params.color,
              },
            ],
          })
        },
      },
      legend: [
        ...otherTitle,
        {
          data: [...othersLegend, ...other.map((item) => item.name)],
          // selectedMode: false,
          // bottom: 20,
          // top: 270,
          bottom: 20,
          // left: size <= 1360 ? 0 : '5%',
          left: size < 1700 ? 110 : 'center',
          icon: 'circle',
          itemWidth: 10,
          itemHeight: 10,
          itemGap: size <= 1360 ? 10 : 15,
          textStyle: {
            color: colorMap.legend,
          },
        },
        {
          data: people.map((item) => item.name),
          // orient: 'vertical',
          top: '10',
          left: '30',
          // right: size <= 1360 ? '1%' : '3%',
          itemWidth: 10,
          itemHeight: 10,
          icon: 'circle',
          itemGap: 30,
          formatter: (name: any) => `{n|${name}}` + `{v|${values[name].value}}`,
          textStyle: {
            color: colorMap.legend,
            rich: {
              v: {
                // width: size <= 1360 ? 35 : 50,
                padding: [0, 6],
                fontSize: 14,
                // color: '#292929',
                fontWeight: 600,
                // align: 'center',
              },
              p: {
                // width: size <= 1360 ? 35 : 40,
                fontSize: 12,
              },
              n: {
                // width: 50,
                fontSize: 12,
              },
            },
          },
        },
      ],
      series: [
        {
          type: 'pie',
          selectedMode: false,
          radius: version === 2 ? (size <= 1280 ? [0, '20%'] : [0, '23%']) : [0, '25%'],
          // center: version === 2 ? ['34%', '43%'] : ['36%', '43%'],
          center: ['50%', '43%'],
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          data: people.map((item, index) => {
            const color = colors.people[index]
            return {
              value: item.value,
              name: item.name,
              itemStyle: { color },
            }
          }),
        },
        {
          type: 'pie',
          radius: version === 2 ? (size <= 1280 ? ['30%', '38%'] : ['36%', '46%']) : ['38%', '48%'],
          // center: version === 2 ? ['34%', '43%'] : ['36%', '43%'],
          center: ['50%', '43%'],
          labelLine: {
            length: 10,
            length2: size <= 1360 ? 10 : size <= 1440 ? 20 : 30,
            lineStyle: { color: '#F0927C' },
          },
          label: {
            formatter: ' {b|{b} }{b|{c}}  {b|{d}%} ',
            borderWidth: 1,
            borderRadius: 4,
            height: size <= 1360 ? 16 : 24,
            rich: {
              b: {
                color: colorMap.text,
                fontSize: size <= 1360 ? 10 : 12,
                lineHeight: size <= 1360 ? 18 : 26,
              },
            },
          },
          data: other
            .concat({
              value: 0,
              name: '临时人员构成',
            })
            .map((item, index) => {
              const randomColor = Color.Rgba(0.3)
              const { color, bgc } = colors.other[index] || {
                color: randomColor.replace('0.3', '0.6'),
                bgc: randomColor,
              }
              return {
                value: item.value,
                name: item.name,
                itemStyle: { color },
                label: {
                  show: item.value > 0,
                  borderColor: '#F0927C',
                  backgroundColor: theme === 'dark' ? 'transparent' : bgc,
                },
              }
            }),
        },
      ],
    }
  }, [other, otherTitle, othersLegend, people, size, values, version, colorMap, theme])

  const getInstance = useCallback((echarts) => {
    echarts?.on('legendselectchanged', () => {
      echarts?.setOption({
        legend: {
          selected: {
            临时人员构成: true,
          },
        },
      })
    })
  }, [])

  if (!people?.length && !other.length) {
    return <Empty />
  }
  return <Pie option={option} height={version === 2 ? '93%' : '336px'} getInstance={getInstance} />
}
export default FlowPortrait
