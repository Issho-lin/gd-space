/*
 * @Author: linqibin
 * @Date: 2022-07-08 16:34:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-11 08:36:47
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './statis.module.less'

const Statis: React.FC<{
  data?: {
    label: string
    value: string
  }[]
}> = ({ data }) => {
  return (
    <div className={styles.statis}>
      {data?.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={index} className={styles['statis-item']}>
          <span className={styles.label}>{item.label}</span>
          <span className={styles.value}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}
export default Statis
