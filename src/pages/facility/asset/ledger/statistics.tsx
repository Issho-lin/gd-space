/*
 * @Author: linqibin
 * @Date: 2023-05-17 08:50:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:17:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResDeviceLedgerStatistics } from '@/api/facility/asset/overview'
import { Icon, Loading } from '@/components'
import { useRef } from 'react'
import styles from './statistics.module.less'

interface IP {
  data?: ResDeviceLedgerStatistics
  loading?: boolean
}

const statistics = [
  { value: '--', label: '全部' },
  { value: '--', label: '在用' },
  { value: '--', label: '报废' },
  { value: '--', label: '闲置' },
  { value: '--', label: '停用' },
]

const StatisCard: React.FC<IP> = ({ data, loading }) => {
  const ref = useRef<HTMLDivElement>(null)

  if (!data?.statisticsVOList?.length) {
    return (
      <div className={styles.static}>
        {statistics?.map((item) => {
          return (
            <div className={styles.item} key={item.label}>
              <div className={styles.value}>{item.value}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
        <Loading show={loading}/>
      </div>
    )
  }

  const onPrev = () => {
    const { current } = ref
    if (!current) {
      return
    }
    current.scrollTo({
      left: current.scrollLeft - 200,
      behavior: 'smooth',
    })
  }

  const onNext = () => {
    const { current } = ref
    if (!current) {
      return
    }
    current.scrollTo({
      left: current.scrollLeft + 200,
      behavior: 'smooth',
    })
  }

  return (
    <div className={styles.box}>
      <div className={styles.prev} onClick={onPrev}>
        <Icon name="prev" size={16} color="#ffffff" />
      </div>
      <div className={styles.next} onClick={onNext}>
        <Icon name="next" size={16} color="#ffffff" />
      </div>
      <div className={styles.static} ref={ref}>
        <div className={styles.item}>
          <div className={styles.value}>{Number(data?.total).toLocaleString()}</div>
          <div className={styles.label}>全部</div>
        </div>
        {data?.statisticsVOList?.map((item) => {
          return (
            <div className={styles.item} key={item.assetStatus}>
              <div className={styles.value}>{Number(item.sum).toLocaleString()}</div>
              <div className={styles.label}>{item.assetStatus}</div>
            </div>
          )
        })}
      </div>
      <Loading show={loading}/>
    </div>
  )
}
export default StatisCard
