/*
 * @Author: linqibin
 * @Date: 2022-06-07 14:32:55
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-04 17:02:25
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './card.vw.module.less'

type PropsType = {
  data: {
    value?: string
    label: string
  }[]
}

const StatisCard: React.FC<PropsType> = ({ data }) => {
  return (
    <ul className={styles.list}>
      {data.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index} className={styles.item}>
          <div className={styles.value}>{item.value || '--'}</div>
          <div className={styles.label}>{item.label}</div>
        </li>
      ))}
    </ul>
  )
}
export default StatisCard
