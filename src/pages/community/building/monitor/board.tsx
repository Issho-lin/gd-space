/*
 * @Author: linqibin
 * @Date: 2022-04-26 15:52:13
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-19 17:19:08
 * @Description: 数据看板
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './board.module.less'

const DataBoard: React.FC<{
  data: {
    label: string
    value: string
  }[]
}> = ({ data }) => {
  return (
    <ul className={styles['data-board']}>
      {data.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index} className={styles.item}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
export default DataBoard
