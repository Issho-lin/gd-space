/*
 * @Author: linqibin
 * @Date: 2022-07-12 15:09:01
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-13 09:00:50
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo } from 'react'
import MiniPie from '../miniPie'
import { Icon } from '@/components'
import { Pie } from '@/components/charts'
import * as echarts from 'echarts/core'
import styles from './card.module.less'
import { useApi } from '@/hooks'

const angle = 0
const scale = 2

const Card: React.FC<{
  filters: any
}> = ({ filters }) => {
  const { useErrorLogNumAPi } = useApi('BuildingErrorLog')
  const { errorLogNum, fetchErrorLogNum } = useErrorLogNumAPi() // 异常数量统计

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
                    color: 'rgba(64, 182, 240, 1)',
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
                    color: 'rgba(64, 182, 240, 1)',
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
  }, [])

  //头部
  const fetchNumStatic = useCallback(() => {
    if (filters.systemProjectId) {
      fetchErrorLogNum({
        systemProjectId: filters?.systemProjectId,
        date: filters?.date,
      })
    }
  }, [fetchErrorLogNum, filters])

  useEffect(() => {
    fetchNumStatic()
  }, [fetchNumStatic])
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h3 className={styles.header}>今日异常</h3>
        <div className={styles.spin}>
          <span className={styles.num}>{errorLogNum?.todayExceptionNum || 0}</span>
          <div className={styles.custom}>
            <Pie option={customOption} height="100%" />
          </div>
        </div>
        <div className={styles.left}>
          <div className={styles.title}>今日异常</div>
          <div className={styles.num}>
            <div className={styles.largeNum}>{errorLogNum?.todayExceptionNum || 0}</div>
            <div className={styles.compare}>
              {errorLogNum?.todayExceptionNum > errorLogNum?.yesterdayExceptionNum && (
                <Icon name="rising" color="rgba(240, 34, 34, 1)" />
              )}
              {errorLogNum?.todayExceptionNum < errorLogNum?.yesterdayExceptionNum && (
                <Icon name="falling" color="rgba(60, 211, 51, 1)" />
              )}
              <div>昨日异常 {errorLogNum?.yesterdayExceptionNum || 0}</div>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          <MiniPie pieData={errorLogNum?.todayPieData} />
        </div>
      </div>
      <div className={styles.info}>
        <h3 className={styles.header}>当月异常</h3>
        <div className={styles.spin}>
          <span className={styles.num}>{errorLogNum?.thisMonthExceptionNum || 0}</span>
          <div className={styles.custom}>
            <Pie option={customOption} height="100%" />
          </div>
        </div>
        <div className={styles.left}>
          <div className={styles.title}>当月异常</div>
          <div className={styles.num}>
            <div className={styles.largeNum}>{errorLogNum?.thisMonthExceptionNum || 0}</div>
            <div className={styles.compare}>
              {errorLogNum?.thisMonthExceptionNum > errorLogNum?.lastMonthExceptionNum && (
                <Icon name="rising" color="rgba(240, 34, 34, 1)" />
              )}
              {errorLogNum?.thisMonthExceptionNum < errorLogNum?.lastMonthExceptionNum && (
                <Icon name="falling" color="rgba(60, 211, 51, 1)" />
              )}
              <div>上月异常 {errorLogNum?.lastMonthExceptionNum || 0}</div>
            </div>
          </div>
        </div>
        <div className={styles.right}>
          <MiniPie pieData={errorLogNum?.thisMonthPieData} />
        </div>
      </div>
    </div>
  )
}
export default Card
