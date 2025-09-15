/*
 * @Author: linqibin
 * @Date: 2024-09-11 10:01:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-11 10:20:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@hooks'
import styles from './statis.module.less'

const Statis: React.FC<{ eMapId?: number }> = ({ eMapId }) => {
  const { useMapDevStatApi } = useApi('ElectronicMap')
  const { data } = useMapDevStatApi(eMapId)

  return (
    <div className={styles.statis}>
      {data?.map((item) => (
        <div key={item.label} className={styles.statis_item}>
          <span className={styles.statis_label}>{item.label}</span>
          <span className={styles.statis_value}>{item.value}</span>
        </div>
      ))}
    </div>
  )
}
export default Statis
