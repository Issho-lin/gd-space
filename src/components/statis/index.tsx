/*
 * @Author: linqibin
 * @Date: 2022-01-04 19:01:08
 * @LastEditors: liuyue
 * @LastEditTime: 2022-03-21 17:32:36
 * @Description: 通用统计数据卡片
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.module.less'
import cx from 'classnames'

const StatisCard: React.FC<{
  data: {
    key: number
    label: string
    value: number | string
  }[]
  noGap?: boolean //没有间距 高度变小
}> = ({ data, noGap }) => {
  return (
    <ul className={cx(styles['statis-card'], noGap ? styles.noGap : '')}>
      {data.map((item) => (
        <li key={item.key} className={styles.item}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
export default StatisCard
