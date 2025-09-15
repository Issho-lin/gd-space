/*
 * @Author: linqibin
 * @Date: 2022-06-06 08:43:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-04 15:59:14
 * @Description: 运营收入
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { LineChart, Pie } from '@/components/charts'
import { useMemo, useState } from 'react'
import * as echarts from 'echarts/core'
import { cfz } from '@/components/charts/tool'
import cx from 'classnames'
import styles from './income.vw.module.less'

type PropsType = {
  total?: number
  pie: {
    parkingIncome: number
    otherIncome: number
  }
  line: {
    xAxis: string[]
    yAxis: number[]
  }
  type?: number
}

const scale = 1.2

const Income: React.FC<PropsType> = ({ total = 0, pie, line, type }) => {
  const legend = useMemo(() => {
    return [
      {
        label: '车场收入',
        value: pie.parkingIncome,
        color: '#EA4824',
      },
      {
        label: '其他收入',
        value: pie.otherIncome,
        color: '#3DCDFF',
      },
    ]
  }, [pie.otherIncome, pie.parkingIncome])

  const [angle] = useState(0)

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        show: false,
      },
      legend: {
        show: false,
      },
      series: [
        // {
        //   name: 'ring5',
        //   type: 'custom',
        //   coordinateSystem: 'none',
        //   renderItem: function (
        //     _params: any,
        //     api: { getWidth: () => number; getHeight: () => number },
        //   ) {
        //     return {
        //       type: 'arc',
        //       shape: {
        //         cx: api.getWidth() * 0.45,
        //         cy: api.getHeight() / 2,
        //         r: (Math.min(api.getWidth() / 2, api.getHeight()) / 2) * scale,
        //         startAngle: ((0 + angle) * Math.PI) / 180,
        //         endAngle: ((90 + angle) * Math.PI) / 180,
        //       },
        //       style: {
        //         stroke: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //           {
        //             offset: 0,
        //             color: 'rgba(88, 156, 190, 1)',
        //           },
        //           {
        //             offset: 1,
        //             color: 'rgba(66, 180, 219, 0)',
        //           },
        //         ]),
        //         fill: 'transparent',
        //         lineWidth: 2,
        //       },
        //       silent: true,
        //     }
        //   },
        //   data: [0],
        // },
        // {
        //   name: 'ring5',
        //   type: 'custom',
        //   coordinateSystem: 'none',
        //   renderItem: function (
        //     _params: any,
        //     api: { getWidth: () => number; getHeight: () => number },
        //   ) {
        //     return {
        //       type: 'arc',
        //       shape: {
        //         cx: api.getWidth() * 0.45,
        //         cy: api.getHeight() / 2,
        //         r: (Math.min(api.getWidth() / 2, api.getHeight()) / 2) * scale,
        //         startAngle: ((180 + angle) * Math.PI) / 180,
        //         endAngle: ((270 + angle) * Math.PI) / 180,
        //       },
        //       style: {
        //         stroke: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //           {
        //             offset: 0,
        //             color: 'rgba(66, 180, 219, 0)',
        //           },
        //           {
        //             offset: 1,
        //             color: 'rgba(88, 156, 190, 1)',
        //           },
        //         ]),
        //         fill: 'transparent',
        //         lineWidth: 2,
        //       },
        //       silent: true,
        //     }
        //   },
        //   data: [0],
        // },
        {
          name: '',
          type: 'pie',
          radius: ['80%', '90%'],
          center: ['50%', '50%'],
          color: legend.map((item) => item.color),
          silent: true,
          clockwise: true,
          startAngle: 90,
          z: 0,
          zlevel: 0,
          label: {
            position: 'center',
            formatter: '{b|运营\n}{c|收入}',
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
          itemStyle: {
            borderWidth: legend.some((item) => item.value === 0) ? 0 : 2,
            borderColor: '#222a40',
          },
          data: legend.map((item) => ({
            name: item.label,
            value: item.value,
          })),
        },
      ],
    }
  }, [legend])

  const customOption = useMemo(() => {
    return {
      tooltip: {
        show: false,
      },
      legend: {
        show: false,
      },
      series: [
        {
          name: 'ring5',
          type: 'custom',
          coordinateSystem: 'none',
          renderItem: function (
            _params: any,
            api: { getWidth: () => number; getHeight: () => number },
          ) {
            return {
              type: 'arc',
              shape: {
                cx: api.getWidth() / 2,
                cy: api.getHeight() / 2,
                r: (Math.min(api.getWidth() / 2, api.getHeight()) / 2) * scale,
                startAngle: ((0 + angle) * Math.PI) / 180,
                endAngle: ((90 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: 'rgba(88, 156, 190, 1)',
                  },
                  {
                    offset: 1,
                    color: 'rgba(66, 180, 219, 0)',
                  },
                ]),
                // stroke: '#589CBE',
                fill: 'transparent',
                lineWidth: 2,
              },
              silent: true,
            }
          },
          data: [0],
        },
        {
          name: 'ring5',
          type: 'custom',
          coordinateSystem: 'none',
          renderItem: function (
            _params: any,
            api: { getWidth: () => number; getHeight: () => number },
          ) {
            return {
              type: 'arc',
              shape: {
                cx: api.getWidth() / 2,
                cy: api.getHeight() / 2,
                r: (Math.min(api.getWidth() / 2, api.getHeight()) / 2) * scale,
                startAngle: ((180 + angle) * Math.PI) / 180,
                endAngle: ((270 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: 'rgba(66, 180, 219, 0)',
                  },
                  {
                    offset: 1,
                    color: 'rgba(88, 156, 190, 1)',
                  },
                ]),
                // stroke: '#589CBE',
                fill: 'transparent',
                lineWidth: 2,
              },
              silent: true,
            }
          },
          data: [0],
        },
      ],
    }
  }, [angle])

  const lineOption = useMemo(() => {
    return {
      title: {
        text: '运营收入趋势',
        textStyle: {
          color: '#FFFFFF',
          fontSize: cfz(15),
        },
      },
      legend: {
        show: false,
      },
      grid: {
        left: '4%',
        right: '4%',
        top: '32%',
        bottom: '10%',
        containLabel: true,
      },
      color: ['#3DCDFF'],
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        confine: true,
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: cfz(12),
            color: '#FFFFFF',
          },
          axisLine: {
            lineStyle: {
              color: '#384D6B',
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          boundaryGap: false,
          data: line.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(12),
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
            },
          },
          name: '运营收入（元）',
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#FFFFFF',
            fontSize: cfz(12),
            align: line.yAxis?.length ? 'center' : 'left',
            padding: [0, 0, 0, 20],
          },
          // ...interval,
        },
      ],
      series: [
        {
          name: '收入',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: cfz(8),
          data: line.yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(66, 180, 219, 0.29)',
              },
              {
                offset: 1,
                color: 'rgba(66, 180, 219, 0)',
              },
            ]),
          },
        },
      ],
    }
  }, [line])

  // const draw = useCallback(() => {
  //   setAngle((pre) => pre - 3)
  //   window.requestAnimationFrame(draw)
  // }, [])

  // useEffect(() => {
  //   setTimeout(() => {
  //     draw()
  //   }, 2000)
  // }, [draw])

  return (
    <>
      <div className={cx(styles.top, { [styles['project-top']]: type === 0 })}>
        <div className={styles.pie}>
          <Pie option={pieOption} height="100%" />
          <div className={styles.custom}>
            <Pie option={customOption} height="100%" />
          </div>
        </div>
        <div className={styles.data}>
          <h3 className={styles.statis}>
            <span className={styles.label}>今日营收总额</span>
            <span className={styles.value}>{total.toLocaleString()}</span>
          </h3>
          <ul className={styles.legend}>
            {legend.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <li key={index} className={styles['legend-item']}>
                <div className={styles.label}>
                  <span className={styles.icon} style={{ background: item.color }} />
                  <span>{item.label}</span>
                </div>
                <span className={styles.value}>{item.value?.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={cx(styles.bottom, { [styles['project-bottom']]: type === 0 })}>
        <LineChart option={lineOption} height="100%" />
      </div>
    </>
  )
}
export default Income
