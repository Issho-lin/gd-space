/*
 * @Author: linqibin
 * @Date: 2023-02-03 16:36:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-03 16:40:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import styles from './data.vw.module.less'

interface IP {
  data: {
    label: string
    value: string | number
  }[]
}
const DataList: React.FC<IP> = ({ data }) => {
  return (
    <ul className={styles['data-list']}>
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
export default DataList
