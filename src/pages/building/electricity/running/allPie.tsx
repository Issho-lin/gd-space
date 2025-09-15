/*
 * @Author: liuyue
 * @Date: 2023-02-14 10:28:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 09:00:48
 * @Description: 集成系统-客流统计-进出口设备统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Empty } from '@/components'
import { BarChart } from '@/components/charts'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useColor } from './hook'

const tabs = [
  {
    value: 0,
    label: '按月份',
  },
  {
    value: 1,
    label: '按年份',
  },
]

const AllPie: React.FC<{ projectId: any }> = ({ projectId }) => {
  const [active, setActive] = useState(0)
  const [time, setTime] = useState(dayjs())
  const formatShow = useMemo(() => {
    return active === 0 ? 'YYYY年MM月' : 'YYYY年'
  }, [active])

  const format = useMemo(() => {
    return active === 0 ? 'YYYY-MM' : 'YYYY'
  }, [active])
  const {
    Running: { useTotalStatisticsApi },
  } = useApi('Buildings')
  const { totalStatistics, fetchTotalStatistics } = useTotalStatisticsApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchTotalStatistics({
      projectId: projectId,
      type: active,
      time: dayjs(time)?.format(format),
    })
  }, [active, fetchTotalStatistics, format, projectId, time])

  const color = useColor()

  const option = useMemo(() => {
    return {
      grid: {
        left: '10%',
        right: '10%',
        top: '20%',
        bottom: '8%',
        containLabel: true,
      },
      legend: {
        bottom: '6%',
        left: 'center',
        icon: 'circle',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
          fontSize: 12,
          color: color.yAxisLabel,
        },
      },
      series: [
        {
          name: '',
          type: 'pie',
          radius: [60, 80],
          center: ['50%', '45%'],
          //roseType: 'area',
          itemStyle: {
            borderRadius: 0,
            borderColor: '#fff',
            borderWidth: 1,
          },
          label: {
            show: false,
            position: 'outside',
            formatter: '{per|{d}%}\n{b|{b}}',
            rich: {
              per: {
                fontSize: 16,
                color: '#EA5532',
                fontWeight: 600,
                lineHeight: 26,
              },
              b: {
                fontSize: 12,
                color: color.yAxisLabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: true,
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          emphasis: {
            label: {
              show: true,
            },
            labelLine: {
              show: true,
              lineStyle: {
                color: color.yAxisLine,
              },
            },
          },
          data: totalStatistics,
        },
      ],
      color: ['#6199F6', '#6CD4E5', '#919AFE', '#BFE1FF'],
    }
  }, [totalStatistics, color])

  const [totalNum, setTotalNum] = useState(0)

  useEffect(() => {
    let num = 0
    totalStatistics.forEach((item: any) => {
      num += +item.value
    })

    setTotalNum(num)
  }, [totalStatistics])

  const onChartLegendselectchanged = useCallback(
    (obj: any) => {
      let num = 0
      const isTrueAry = totalStatistics.filter((item: any) => {
        return obj?.selected?.[item.name] === true
      })

      isTrueAry.forEach((item: any) => {
        num += +item.value
      })
      setTotalNum(num)
    },
    [totalStatistics],
  )

  return (
    <>
      <DatePicker
        picker={active === 0 ? 'month' : 'year'}
        format={formatShow}
        style={{ width: 120, marginRight: 24 }}
        value={time}
        allowClear={false}
        onChange={(v) => {
          setTime(v as any)
        }}
      />
      <Tabs onChange={setActive} data={tabs} />
      {!totalStatistics?.length ? (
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
          <Empty width={150} />
        </div>
      ) : (
        <BarChart
          option={option}
          height="92%"
          onEvents={{ legendselectchanged: onChartLegendselectchanged }}
        />
      )}
      {!!totalStatistics?.length && (
        <div
          style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100px',
            transform: 'translate(-50%,-16%)',
          }}
        >
          <div style={{ fontWeight: '600', fontSize: '28px' }}>{totalNum}</div>
          <div style={{ transform: 'translate(0,-5px)', fontSize: '16px' }}>Kwh</div>
        </div>
      )}
    </>
  )
}

export default AllPie
