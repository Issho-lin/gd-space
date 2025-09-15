/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:13:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:50:27
 * @Description: 异常告警
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useMemo } from 'react'
import StatisCard from './card'
import Tabs from './tab'
import cx from 'classnames'
// import { useProjAlarm } from '../hooks/useProjectApi'
import styles from './alarm.vw.module.less'
import type { ProjAlarmListType, ProjAlarmStatisType } from '@/api/bi/ioc'
import { requireImage } from '@/utils/tool'

const tabs = [
  {
    label: '今日',
    value: 1,
  },
  {
    label: '本月',
    value: 2,
  },
]

type PropsType = {
  onChange?: (active: React.Key) => void
  statis?: ProjAlarmStatisType
  list: ProjAlarmListType[]
  active: React.Key
}

const Alarm: React.FC<PropsType> = ({ onChange, statis, list, active }) => {
  // const { changeAlarmType: onChange, alarmStatis: statis, alarmList: list } = useProjAlarm(0)

  const statisData = useMemo(() => {
    return [
      {
        label: '异常总数',
        value: statis?.eventSum?.toLocaleString() || '--',
      },
      {
        label: '已处理',
        value: statis?.doSum?.toLocaleString() || '--',
      },
      {
        label: '待处理',
        value: statis?.unDoSum?.toLocaleString() || '--',
      },
    ]
  }, [statis])

  return (
    <>
      <Tabs data={tabs} onChange={onChange} active={active} />
      <StatisCard data={statisData} />
      {!!list.length ? (
        <ul className={styles.list}>
          {list.map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={index} className={styles['list-item']}>
              <div className={styles.content}>{item.eventDesc}</div>
              <p className={styles.sub}>
                <span className={styles.time}>{item.eventTime}</span>
                <span className={cx(styles.status, { [styles.undo]: item.eventStatus === 0 })}>
                  {item.eventStatus === 0 ? '未处理' : '已处理'}
                </span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <img src={requireImage('/src/assets/img/ioc/empty.png')} alt="" />
          <span className={styles.text}>暂无数据</span>
        </div>
      )}
    </>
  )
}
export default Alarm
