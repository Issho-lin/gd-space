/*
 * @Author: linqibin
 * @Date: 2023-02-06 15:42:25
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-16 16:44:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import styles from './circle.vw.module.less'

const DeviceCircle: React.FC<{ deviceData: any }> = ({ deviceData }) => {
  return (
    <div className={styles.list}>
      {deviceData.map((item: any, idx: any) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={idx} className={styles.item}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
export default DeviceCircle
