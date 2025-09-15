/*
 * @Author: linqibin
 * @Date: 2025-03-28 16:47:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-28 16:55:45
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './statis.module.less'

interface IProps {
  data: {
    label: string
    value: number | string
  }[]
}
const StatisCard: React.FC<IProps> = ({ data }) => {
  return (
    <div className={styles.statis_card}>
      <div className={styles.statis_card_main}>
        {data.slice(0, -1).map((item) => (
          <div className={styles.statis_card_item} key={item.label}>
            <span className={styles.statis_card_item_label}>{item.label}</span>
            <span className={styles.statis_card_item_value}>{item.value}</span>
          </div>
        ))}
      </div>
      <div className={styles.statis_card_extra}>
        <div className={styles.statis_card_item}>
          <span className={styles.statis_card_item_label}>{data[data.length - 1].label}</span>
          <span className={styles.statis_card_item_value}>{data[data.length - 1].value}</span>
        </div>
      </div>
    </div>
  )
}
export default StatisCard
