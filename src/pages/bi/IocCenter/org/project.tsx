/*
 * @Author: linqibin
 * @Date: 2022-06-02 11:40:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:20:44
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useMemo, useState } from 'react'
import { cfz } from '@/components/charts/tool'
import cx from 'classnames'
import styles from './project.vw.module.less'

const Project: React.FC<{
  data?: {
    orgName: string
    projectCount: number
  }[]
}> = ({ data }) => {
  const [active, setActive] = useState(0)

  const pages = useMemo(() => {
    if (!data || data.length < 9) {
      return []
    }
    return new Array(Math.floor(data.length / 8)).fill(0)
  }, [data])

  const chartData = useMemo(() => {
    if (!data) {
      return []
    }
    return [...data].splice(8 * active, 8)
  }, [active, data])

  const xAxis = useMemo(() => {
    return chartData?.map((item) => item.orgName)
  }, [chartData])

  const yAxis = useMemo(() => {
    return chartData?.map((item) => item.projectCount)
  }, [chartData])

  const option = useMemo(() => {
    return {
      grid: {
        left: '2%',
        right: '13%',
        top: '10%',
        bottom: '20%',
        containLabel: true,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        confine: true,
      },
      xAxis: [
        {
          type: 'value',
          splitLine: {
            show: false, //分隔线
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisPointer: {
            type: 'none',
          },
          axisLabel: {
            show: false,
          },
        },
      ],
      yAxis: [
        {
          type: 'category',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(14),
            rich: {
              n: {
                width: cfz(15),
                fontSize: cfz(12),
                align: 'left',
                color: 'rgba(92, 140, 203, 1)',
                verticalAlign: 'middle',
              },
              p: {
                width: cfz(85),
                fontSize: cfz(12),
                align: 'left',
                color: 'rgba(64, 62, 62, 1)',
                verticalAlign: 'middle',
              },
            },
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          data: xAxis,
        },
      ],
      series: [
        {
          name: '项目数量',
          type: 'bar',
          barWidth: cfz(5),
          stack: 'total',
          itemStyle: {
            color: '#3DCDFF',
          },
          data: yAxis,
          showBackground: false,
          label: {
            show: true,
            position: 'right',
            verticalAlign: 'middle',
            align: 'center',
            offset: [0, 2],
            color: '#FFFFFF',
            fontSize: cfz(12),
            formatter: function (params: any) {
              return params.value
            },
          },
          labelLayout(params: any) {
            return {
              x: '92%',
              y: params.rect.y + params.rect.height / 2,
            }
          },
        },
      ],
      legend: {
        show: false,
      },
    }
  }, [xAxis, yAxis])
  return (
    <>
      <ul className={styles.page}>
        {pages.map((_, index) => (
          <li
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            onClick={() => setActive(index)}
            className={cx(styles['page-item'], { [styles.active]: active === index })}
          />
        ))}
      </ul>
      <BarChart option={option} height="100%" width="100%" />
    </>
  )
}
export default Project
