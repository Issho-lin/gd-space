/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 10:45:53
 * @Description: 设备监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useMemo, useCallback, useEffect } from 'react'
import PieChart from '@/components/charts/pie'
import { cfz } from '@/components/charts/tool'
import styles from './board4.vw.module.less'

const statis = [
  {
    key: 1,
    name: '在线率',
    num: '75.47%',
    compare: '0.79',
  },
  {
    key: 2,
    name: '异常率',
    num: '0%',
  },
  {
    key: 3,
    name: '离线率',
    num: '24.53%',
    compare: '-0.79',
  },
]

function getCirlPoint(x0: number, y0: number, r: number, angle: number) {
  const x1 = x0 + r * Math.cos((angle * Math.PI) / 180)
  const y1 = y0 + r * Math.sin((angle * Math.PI) / 180)
  return {
    x: x1,
    y: y1,
  }
}

const Board4: React.FC = () => {
  const [value] = useState(100)
  const [angle, setAngle] = useState(0)
  const option = useMemo(() => {
    return {
      title: {
        text: '{a|' + value + '}{c|%}\n{b|设备完好率}',
        x: 'center',
        y: 'center',
        textStyle: {
          rich: {
            a: {
              fontSize: cfz(28),
              color: '#29EEF3',
            },
            b: {
              fontSize: cfz(14),
              color: '#ffffff',
              padding: [5, 0],
            },
            c: {
              fontSize: cfz(14),
              color: '#ffffff',
            },
          },
        },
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
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.7,
                startAngle: ((0 + angle) * Math.PI) / 180,
                endAngle: ((90 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: '#0CD3DB',
                fill: 'transparent',
                lineWidth: 1.5,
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
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.7,
                startAngle: ((180 + angle) * Math.PI) / 180,
                endAngle: ((270 + angle) * Math.PI) / 180,
              },
              style: {
                stroke: '#0CD3DB',
                fill: 'transparent',
                lineWidth: 1.5,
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
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.8,
                startAngle: ((270 + -angle) * Math.PI) / 180,
                endAngle: ((40 + -angle) * Math.PI) / 180,
              },
              style: {
                stroke: '#0CD3DB',
                fill: 'transparent',
                lineWidth: 1.5,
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
                r: (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.8,
                startAngle: ((90 + -angle) * Math.PI) / 180,
                endAngle: ((220 + -angle) * Math.PI) / 180,
              },
              style: {
                stroke: '#0CD3DB',
                fill: 'transparent',
                lineWidth: 1.5,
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
            const x0 = api.getWidth() / 2
            const y0 = api.getHeight() / 2
            const r = (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.8
            const point = getCirlPoint(x0, y0, r, 90 + -angle)
            return {
              type: 'circle',
              shape: {
                cx: point.x,
                cy: point.y,
                r: 4,
              },
              style: {
                stroke: '#0CD3DB',
                fill: '#0CD3DB',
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
            params: any,
            api: { getWidth: () => number; getHeight: () => number },
          ) {
            const x0 = api.getWidth() / 2
            const y0 = api.getHeight() / 2
            const r = (Math.min(api.getWidth(), api.getHeight()) / 2) * 0.8
            const point = getCirlPoint(x0, y0, r, 270 + -angle)
            return {
              type: 'circle',
              shape: {
                cx: point.x,
                cy: point.y,
                r: 4,
              },
              style: {
                stroke: '#0CD3DB',
                fill: '#0CD3DB',
              },
              silent: true,
            }
          },
          data: [0],
        },
        {
          name: '',
          type: 'pie',
          radius: ['58%', '45%'],
          silent: true,
          clockwise: true,
          startAngle: 90,
          z: 0,
          zlevel: 0,
          label: {
            normal: {
              position: 'center',
            },
          },
          data: [
            {
              value: value,
              name: '',
              itemStyle: {
                normal: {
                  color: {
                    // 完成的圆环的颜色
                    colorStops: [
                      {
                        offset: 0,
                        color: '#4FADFD', // 0% 处的颜色
                      },
                      {
                        offset: 1,
                        color: '#28E8FA', // 100% 处的颜色
                      },
                    ],
                  },
                },
              },
            },
            {
              value: 100 - value,
              name: '',
              label: {
                normal: {
                  show: false,
                },
              },
              itemStyle: {
                normal: {
                  color: '#173164',
                },
              },
            },
          ],
        },
      ],
    }
  }, [angle, value])

  const draw = useCallback(() => {
    setAngle((pre) => pre + 3)
  }, [])
  useEffect(() => {
    draw()
    let timer = 0
    setTimeout(() => {
      timer = window.setInterval(draw, 80)
    }, 1000)
    return () => {
      clearInterval(timer)
      timer = 0
    }
  }, [draw])
  return (
    <>
      <ul className={styles.statis}>
        {statis.map((o) => (
          <li key={o.key}>
            <span className={styles.num}>
              {o.num}
              {o.compare && (
                <span className={styles[`${parseFloat(o.compare) > 0 ? 'up' : 'down'}`]}>
                  <i className={`iconfont icon-${parseFloat(o.compare) > 0 ? 'up' : 'down'}`} />
                  {o.compare}
                </span>
              )}
            </span>
            <span className={styles.name}>{o.name}</span>
          </li>
        ))}
      </ul>
      <PieChart option={option} height="12.4vw" />
    </>
  )
}
export default Board4
