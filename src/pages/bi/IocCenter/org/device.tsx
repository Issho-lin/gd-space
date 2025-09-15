/*
 * @Author: linqibin
 * @Date: 2022-06-02 15:23:12
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-21 14:44:33
 * @Description: 设备概况
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { cfz } from '@/components/charts/tool'
import { useResize } from '@/hooks'
import cx from 'classnames'
import { useMemo } from 'react'
import styles from './device.vw.module.less'

const color = ['#3DCDFF', '#F04B25', '#E67E24', '#F1C095', '#547FBC']

type PropsType = {
  statis: {
    onLine: number
    offLine: number
    total: number
    onlineRate: number | string
    offlineRate: number | string
  }
  chartData: {
    name: string
    value: number
    percent: number
  }[]
}

const Device: React.FC<PropsType> = ({ statis, chartData }) => {
  const [size] = useResize()

  const gapData = useMemo(() => {
    const sum = chartData.reduce((per, cur) => per + cur.value, 0)
    const gap = (1 * sum) / 100
    return {
      name: '',
      value: gap,
      itemStyle: {
        color: 'transparent',
      },
    }
  }, [chartData])

  const option = useMemo(() => {
    return {
      tooltip: {
        show: false,
      },
      legend: chartData?.map((item, index) => {
        return {
          data: [item.name],
          icon: 'circle',
          itemWidth: cfz(6),
          itemHeight: cfz(6),
          left: '40%',
          // top: index * cfz(28),
          top: `${40 + (index - Math.floor((chartData?.length || 0) / 2)) * 20}%`,
          // y: 'center',
          // top: 20,
          backgroundColor: '#262E43',
          // width: 202,
          // height: 50,
          // padding: cfz(size <= 1360 ? 3 : 5),
          padding: (size <= 1350 ? [4, 5, 2, 5] : [5, 5, 4, 5]).map((pd) => cfz(pd)),
          formatter: (name: any) => `{n|${name}}` + `{v|${item.value}} {v|${item.percent}%}`,
          textStyle: {
            // fontSize: 14,
            color: '#FFFFFF',
            rich: {
              v: {
                // width: size <= 1280 ? 35 : 40,
                fontSize: cfz(14),
                align: 'right',
                width: cfz(52.5),
                // height: cfz(24),
              },
              n: {
                width: cfz(75),
                // height: cfz(24),
                fontSize: cfz(14),
              },
            },
          },
        }
      }),
      series: [
        {
          name: '',
          type: 'pie',
          hoverAnimation: false,
          legendHoverLink: false,
          radius: ['53%', '73%'],
          center: ['18%', '50%'],
          color: color.map(() => 'rgba(122, 122, 122, 0.1)'),
          label: {
            position: 'center',
            formatter: '{b|设备\n}{c|占比}',
            rich: {
              b: {
                fontSize: cfz(14),
                color: '#FFFFFF',
                fontWeight: 400,
                lineHeight: cfz(20),
              },
              c: {
                fontSize: cfz(14),
                color: '#FFFFFF',
                fontWeight: 400,
                lineHeight: cfz(20),
              },
            },
          },
          labelLine: {
            show: false,
          },
          tooltip: {
            show: false,
          },
          // itemStyle: {
          //   borderWidth: 1,
          //   borderColor: '#1b2339',
          // },
          data: chartData
            .map((item) => [
              {
                name: '',
                value: item.value,
              },
              gapData,
            ])
            .flat(),
        },
        {
          name: '',
          type: 'pie',
          radius: ['73%', '80%'],
          center: ['18%', '50%'],
          color: color.map((item) => item),
          label: {
            show: false,
          },
          // itemStyle: {
          //   borderWidth: 1,
          //   borderColor: '#1b2339',
          // },
          data: chartData
            .map((item) => [
              {
                name: item.name,
                value: item.value,
              },
              gapData,
            ])
            .flat(),
        },
      ],
    }
  }, [chartData, gapData, size])
  return (
    <div className={styles.device}>
      <ul className={styles['bar-chart']}>
        <li className={cx(styles.item, styles.online)}>
          <span className={styles.label}>在线台数</span>
          <div className={styles.bar}>
            <div style={{ width: statis.onlineRate }} className={styles.progress}>
              <span className={styles.value}>{statis.onLine}</span>
            </div>
          </div>
          <span className={styles.percent}>{statis.onlineRate}</span>
        </li>
        <li className={cx(styles.item, styles.outline)}>
          <span className={styles.label}>离线台数</span>
          <div className={styles.bar}>
            <div style={{ width: statis.offlineRate }} className={styles.progress}>
              <span className={styles.value}>{statis.offLine}</span>
            </div>
          </div>
          <span className={styles.percent}>{statis.offlineRate}</span>
        </li>
      </ul>
      <div className={styles.chart}>
        <div className={styles.canvas}>
          <Pie option={option} height="100%" />
        </div>
        {/* <ul className={styles.lengend}>
          {chartData.map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={index} className={styles.item}>
              <div className={styles.left}>
                <span className={styles.icon} style={{ backgroundColor: color[index] }} />
                <span className={styles.name}>{item.name}</span>
              </div>
              <div className={styles.right}>
                <span className={styles.value}>{item.value}</span>
                <span className={styles.percent}>{item.percent}%</span>
              </div>
            </li>
          ))}
        </ul> */}
      </div>
    </div>
  )
}
export default Device
