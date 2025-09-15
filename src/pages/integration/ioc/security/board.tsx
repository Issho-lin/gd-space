/*
 * @Author: linqibin
 * @Date: 2023-02-03 10:04:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-03 10:21:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import styles from './board.vw.module.less'

interface IP {
  data: {
    label: string
    value: string | number
  }[]
}

const DataBoard: React.FC<IP> = ({ data }) => {
  return (
    <ul className={styles['data-board']}>
      {data.map((item, idx) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={idx} className={styles['data-item']}>
          <span className={styles['item-value']}>{item.value}</span>
          <span className={styles['item-label']}>{item.label}</span>
        </li>
      ))}
    </ul>
  )
}
export default DataBoard
