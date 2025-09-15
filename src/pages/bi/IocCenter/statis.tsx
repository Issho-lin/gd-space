/*
 * @Author: linqibin
 * @Date: 2022-06-09 18:39:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-09 19:32:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import cx from 'classnames'
import styles from './statis.vw.module.less'

// const data = [
//     {
//         label: '今日收入',
//         value: '48,9600.00'
//     }, {
//         label: '项目总数',
//         value: '24'
//     }, {
//         label: '设备总数',
//         value: '4820'
//     }, {
//         label: '服务人数',
//         value: '47000'
//     }
// ]

const Statis: React.FC<{
  projectInfo?: {
    projectSum: number
    clientSum: number
  }
  incomeTotal?: number
  deviceTotal?: number
  offLine?: number
  abnormal?: number
  alarm?: number
  type: number
}> = ({ projectInfo, type, incomeTotal, deviceTotal, offLine, abnormal, alarm }) => {
  const data = useMemo(() => {
    if (type === 0) {
      return [
        {
          label: '设备总数',
          value: deviceTotal,
        },
        {
          label: '离线设备',
          value: offLine,
        },
        {
          label: '故障',
          value: abnormal,
        },

        {
          label: '异常告警',
          value: alarm,
        },
        {
          label: '今日运营收入',
          value: incomeTotal,
        },
      ]
    }
    return [
      {
        label: '今日收入',
        value: incomeTotal,
      },
      {
        label: '项目总数',
        value: projectInfo?.projectSum,
      },
      {
        label: '设备总数',
        value: deviceTotal,
      },
      {
        label: '服务人数',
        value: projectInfo?.clientSum,
      },
    ]
  }, [
    abnormal,
    alarm,
    deviceTotal,
    incomeTotal,
    offLine,
    projectInfo?.clientSum,
    projectInfo?.projectSum,
    type,
  ])
  return (
    <ul className={cx(styles.statis, { [styles.project]: type === 0 })}>
      {data.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index} className={styles.item}>
          <span className={styles.value}>{item.value?.toLocaleString()}</span>
          <span className={styles.label}>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
export default Statis
