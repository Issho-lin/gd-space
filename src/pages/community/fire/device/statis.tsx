/*
 * @Author: linqibin
 * @Date: 2022-12-21 10:26:39
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-21 11:39:28
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Loading } from '@components'
import styles from './statis.module.less'

interface IP {
  data: {
    label: string
    value: string
  }[]
  loading: boolean
}

const DeviceStatis: React.FC<IP> = ({ data, loading }) => {
  return (
    <ul className={styles['device-statis']}>
      {data.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={index} className={styles['device-statis-item']}>
          <span className={styles['device-statis-value']}>{item.value}</span>
          <span className={styles['device-statis-label']}>{item.label}</span>
        </li>
      ))}
      <Loading show={loading}/>
    </ul>
  )
}
export default DeviceStatis
