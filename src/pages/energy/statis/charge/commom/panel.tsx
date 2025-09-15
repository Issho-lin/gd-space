/*
 * @Author: liuyue
 * @Date:  2024-12-30 15:00:14
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 11:00:50
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useMemo } from 'react'
import styles from './panel.module.less'
import { Icon } from '@components'

const Panel: React.FC<{ data: any; type: string }> = ({ data, type }) => {
  const panelData = useMemo(() => {
    return [
      {
        key: 'totalBill',
        title: `总${type}费`,
        periodTotalBill: data?.totalBill || '--',
        periodTotalUsed: data?.totalUsed || '--',
        color: '#F9906B',
      },
      {
        key: 'peakPeriodTotalBill',
        title: '峰时段',
        periodTotalBill: data?.peakPeriodTotalBill || '--',
        periodTotalUsed: data?.peakPeriodTotalUsed || '--',
        periodPrice: data?.peakPeriodPrice || '--',
        color: '#71A8FD',
      },
      {
        key: 'regularPeriodTotalBill',
        title: '平时段',
        periodTotalBill: data?.regularPeriodTotalBill || '--',
        periodTotalUsed: data?.regularPeriodTotalUsed || '--',
        periodPrice: data?.regularPeriodPrice || '--',
        color: '#76E0A4',
      },
      {
        key: 'valleyPeriodTotalBill',
        title: '谷时段',
        periodTotalBill: data?.valleyPeriodTotalBill || '--',
        periodTotalUsed: data?.valleyPeriodTotalUsed || '--',
        periodPrice: data?.valleyPeriodPrice || '--',
        color: '#A6A8FF',
      },
    ]
  }, [
    data?.peakPeriodPrice,
    data?.peakPeriodTotalBill,
    data?.peakPeriodTotalUsed,
    data?.regularPeriodPrice,
    data?.regularPeriodTotalBill,
    data?.regularPeriodTotalUsed,
    data?.totalBill,
    data?.totalUsed,
    data?.valleyPeriodPrice,
    data?.valleyPeriodTotalBill,
    data?.valleyPeriodTotalUsed,
    type,
  ])

  return (
    <div className={styles.panel}>
      {panelData?.map((item) => {
        return (
          <div className={styles.item} key={item.title}>
            <div className={styles.left}>
              <Icon name={item.key} size={24} color={item.color} />
              <div className={styles.title}> {item.title} </div>
            </div>

            {item.periodPrice && (
              <div className={styles.periodPrice}>
                <Icon name={'price'} size={16} color={'#7FB0FD'} />
                &nbsp;
                {type}价：{item.periodPrice}元
              </div>
            )}

            <div className={styles.main}>
              <div className={styles.M_item}>
                <div className={styles.label}>{type}费（元）</div>
                <div className={styles.value}>{item.periodTotalBill}</div>
              </div>
              <div className={styles.M_item}>
                <div className={styles.label}>
                  用{type}量（{type === '电' ? 'kWh' : '吨/m3'}）
                </div>
                <div className={styles.value}>{item.periodTotalUsed}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
export default Panel
