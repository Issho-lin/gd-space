/*
 * @Author: linqibin
 * @Date: 2023-05-17 08:50:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:35:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Loading } from '@/components'
import { useRef } from 'react'
import styles from './statistics.module.less'

interface IP {
  data: {
    value: string
    label: string
  }[]
  loading?: boolean
}

const StatisCard: React.FC<IP> = ({ data, loading }) => {
  const ref = useRef<HTMLDivElement>(null)

  if (!data?.length) {
    return null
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
        {data?.map((item) => {
          return (
            <div className={styles.item} key={item.label}>
              <div className={styles.value}>{Number(item.value).toLocaleString()}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
      </div>
      <Loading show={loading}/>
    </div>
  )
}
export default StatisCard
