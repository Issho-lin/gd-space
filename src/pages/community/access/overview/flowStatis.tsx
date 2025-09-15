/*
 * @Author: linqibin
 * @Date: 2022-01-21 12:17:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 08:49:10
 * @Description: 门禁概览-门禁流量统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState } from 'react'
import * as echarts from 'echarts/core'
import { BarChart } from '@/components/charts'
import cx from 'classnames'
import styles from './flowStatis.module.less'
import type { CoordType } from '@/api/community/access/overview'
import { useStyleStore } from '@store/style'
import { genHtml } from '@/components/charts/basicTooltip'

const tabs = ['本周', '本月', '本季度']

const FlowStatis: React.FC<{
  data: CoordType & { barWidth: number }
  version?: number
  onChange?: (type: number) => void
}> = ({ data, version = 1, onChange }) => {
  const [active, setActive] = useState<number>(0)
  const interval = useMemo(() => {
    if (Math.max(...data.yAxis) < 6) {
      return {
        interval: 1,
        min: 0,
        max: 6,
      }
    }
    return {}
  }, [data])

  const theme = useStyleStore((state) => state.theme)

  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        text: '#ffffffc9',
        axisLine: '#264B97',
        splitLine: '#264B97',
      }
    }
    return {
      text: '#3C3C3C',
      axisLine: '#979797',
      splitLine: '#DCDCDC',
    }
  }, [theme])

  const option = useMemo(() => {
    return {
      grid: {
        left: '6%',
        right: '6%',
        top: version === 2 ? '15%' : '20%',
        bottom: version === 2 ? '10%' : '15%',
        containLabel: true,
      },
      color: ['rgba(113, 168, 253, 1)', 'rgba(238, 104, 59, 1)'],
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            title: params[0].name,
            items: params.map((item) => ({
              label: item.marker + item.seriesName,
              value: item.value,
            })),
          })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: color.text,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: data.xAxis,
          boundaryGap: false,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: color.text,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: color.axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.splitLine,
              type: 'dashed',
            },
          },
          ...interval,
        },
      ],
      series: [
        {
          name: '门禁流量',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: data.yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(75, 143, 249, 1)',
              },
              {
                offset: 1,
                color: 'rgba(241, 246, 255, 0.37)',
              },
            ]),
          },
        },
        {
          name: '使用人数',
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: data.userNum,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(238, 104, 59, 1)',
              },
              {
                offset: 1,
                color: 'rgba(241, 246, 255, 0.37)',
              },
            ]),
          },
        },
      ],
    }
  }, [data, interval, version, color])

  return (
    <>
      <div className={cx(styles.tabs, styles[`version-${version}`])}>
        {tabs.map((item, index) => (
          <a
            className={cx({ [styles.active]: active === index })}
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            onClick={() => {
              setActive(index)
              onChange?.(index)
            }}
          >
            {item}
          </a>
        ))}
      </div>
      <BarChart option={option} height={version === 2 ? '93%' : '336px'} />
    </>
  )
}
export default FlowStatis
