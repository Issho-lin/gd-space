/*
 * @Author: linqibin
 * @Date: 2023-05-17 08:50:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 10:43:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Loading from '../loading'
import styles from './new.module.less'

interface IP {
  data?: OptionsType[]
  loading?: boolean
}

const StatisCardNew: React.FC<IP> = ({ data, loading }) => {
  return (
      <div className={styles.static}>
        {data?.map((item: any) => {
          return (
            <div className={styles.item} key={item.label}>
              <div className={styles.value}>{Number(item.value).toLocaleString()}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
      <Loading show={loading} />
      </div>
  )
}
export default StatisCardNew
