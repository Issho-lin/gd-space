/*
 * @Author: linqibin
 * @Date: 2023-02-06 16:50:05
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-24 16:53:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Tabs from '../common/tabs'
import { Pie, BarChart } from '@/components/charts'
import { useCallback, useEffect, useMemo, useRef } from 'react'
import { cfz } from '@/components/charts/tool'
import { Icon } from '@/components'
import * as echarts from 'echarts/core'
import styles from './alarmState.vw.module.less'
import { useApi } from '@/hooks'
import NoData from '../common/noData'

const tabs = [
  {
    value: 2,
    label: '本月',
  },
  {
    value: 3,
    label: '本年',
  },
]

const AlarmState: React.FC<{ projectId: any }> = ({ projectId }) => {
  const {
    DeviceIoc: { useDeviceIocApi },
  } = useApi('Integration')
  const { statistics, percentageList, fetchWarninginfoTrend } = useDeviceIocApi()

  const timer = useRef(0)

  const fetchInfo = useCallback(
    (active) => {
      if (!projectId || !active) {
        return
      }
      fetchWarninginfoTrend({ projectId, type: active })
      if (timer.current) {
        clearInterval(timer.current)
      }
      timer.current = window.setInterval(() => {
        fetchWarninginfoTrend({ projectId, type: active })
      }, 1000 * 60)
    },
    [fetchWarninginfoTrend, projectId],
  )

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
    }
  }, [])

  const pieData = useMemo(() => {
    return [
      {
        name: '已恢复',
        value: statistics?.recovered,
        itemStyle: {
          color: {
            type: 'linear',
            x: 1,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: '#3CBAD8', // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#2D6CF2', // 100% 处的颜色
              },
            ],
            globalCoord: false, // 缺省为 false
          },
        },
      },
      {
        name: '未恢复',
        value: statistics?.unRecovered,
        itemStyle: {
          color: '#1E3663',
        },
      },
    ]
  }, [statistics])

  const itemSize = useMemo(() => {
    return cfz(3)
  }, [])
  const pieOption = useMemo(() => {
    return {
      title: {
        text: [`{v|${statistics?.total}}`, '\n', '{n|今日告警}'].join(''),
        x: 'center',
        y: 'center',
        textStyle: {
          rich: {
            v: {
              fontSize: cfz(28),
              color: '#FFFFFF',
              fontWeight: 600,
              align: 'center',
            },
            n: {
              fontSize: cfz(12),
              color: '#FFFFFF',
              align: 'center',
            },
          },
        },
      },
      tooltip: {
        trigger: 'item',
        confine: true,
      },
      legend: {
        show: false,
      },
      series: [
        {
          name: '',
          type: 'pie',
          center: ['50%', '50%'],
          radius: ['50%', '60%'],
          percentPrecision: 0,
          label: {
            show: true,
            backgroundColor: '#6084EB',
            width: 0,
            height: 0,
            lineHeight: 0,
            borderRadius: itemSize,
            padding: [itemSize, -itemSize, itemSize, -itemSize],
          },
          labelLine: {
            show: true,
            length: cfz(20),
            length2: cfz(80),
            lineStyle: {
              color: '#6084EB',
            },
          },
          data: pieData,
        },
        {
          name: '',
          type: 'pie',
          center: ['50%', '50%'],
          radius: ['50%', '60%'],
          percentPrecision: 0,
          overflow: 'none',
          label: {
            show: true,
            padding: [0, 0, 0, 0],
            formatter: (params: any) => {
              return '{v|' + params.name + params.value + '}'
            },
            rich: {
              v: {
                color: '#FFFFFF',
                fontSize: cfz(12),
              },
            },
          },
          labelLine: {
            length: cfz(5),
            length2: cfz(20),
            lineStyle: {
              color: 'transparent',
            },
          },
          data: pieData,
        },
      ],
    }
  }, [statistics?.total, itemSize, pieData])

  const barData = useMemo(() => {
    return {
      x: percentageList.XData,
      y: percentageList.YData,
    }
  }, [percentageList.XData, percentageList.YData])

  const barOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
      },
      dataset: [
        {
          dimensions: ['name', 'value'],
          source:
            barData?.x?.map((item: any, idx: string | number) => [item, barData?.y?.[idx]]) || [],
        },
        {
          transform: {
            type: 'sort',
            config: { dimension: 'value', order: 'desc' },
          },
        },
      ],
      xAxis: [
        {
          type: 'value',
          axisLabel: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#2B344C',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
          },
        },
      ],
      yAxis: [
        {
          type: 'category',
          inverse: true,
          axisLabel: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            formatter: (value: string, index: number) => {
              return `{i|${index + 1}}` + '{c|' + '}' + '{v|' + value + '}'
            },
            rich: {
              i: {
                width: cfz(18),
                borderRadius: cfz(4),
                borderWidth: cfz(1),
                align: 'center',
                verticalAlign: 'middle',
                borderColor: '#3AB0DC',
                color: '#3AB0DC',
                padding: [cfz(2), 0, cfz(1), 0],
              },
              v: {
                minWidth: 'fit-content',
                align: 'center',
                width: cfz(90),
              },
              c: {
                width: cfz(6),
              },
            },
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#2B344C',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: false,
          },
        },
      ],
      grid: {
        left: '12%',
        right: '12%',
        top: '0%',
        bottom: '6%',
        containLabel: true,
      },
      series: [
        {
          name: '告警值',
          type: 'bar',
          barWidth: 8,
          encode: { x: 'value', y: 'name' },
          datasetIndex: 1,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              {
                offset: 0,
                color: '#3CBBD8',
              },
              {
                offset: 1,
                color: '#2C63F6',
              },
            ]),
            borderRadius: [0, cfz(5), cfz(5), 0],
          },
          label: {
            show: true,
            position: 'right',
            color: '#3CB9D9',
            formatter: (params: any) => {
              return params.data[1] + '%'
            },
          },
        },
      ],
    }
  }, [barData.x, barData.y])

  return (
    <>
      <Tabs data={tabs} onChange={fetchInfo} />
      <h3 className={styles.title}>
        历史告警类型排名：
        <span className={styles.value}>
          TOP5 <Icon name="up2" color="#FF9E46" />
        </span>
      </h3>
      <Pie option={pieOption} height="8.68vw" />

      {barData?.x?.length !== 0 && <BarChart option={barOption} height="calc(100% - 12.48vw)" />}
      {barData?.x?.length === 0 && <NoData height={'calc(100% - 12.48vw)'} />}
    </>
  )
}
export default AlarmState
