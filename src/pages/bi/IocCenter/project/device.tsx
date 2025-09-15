/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:26:27
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-07 11:03:17
 * @Description: 设施设备运行状况
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './device.vw.module.less'

type PropsType = {
  data: {
    onLine: number
    offLine: number
    total: number
    onlineRate: number | string
    offlineRate: number | string
  }
}

const Device: React.FC<PropsType> = ({ data }) => {
  return (
    <>
      <div className={styles.statis}>
        <span className={styles.label}>设备总数</span>
        <span className={styles.value}>{data?.total}</span>
      </div>
      <ul className={styles['bar-chart']}>
        <li className={cx(styles.item, styles.online)}>
          <span className={styles.label}>正常设备</span>
          <div className={styles.bar}>
            <div style={{ width: data.onlineRate }} className={styles.progress}>
              <span className={styles.value}>{data?.onLine}</span>
            </div>
          </div>
          <span className={styles.percent}>{data.onlineRate}</span>
        </li>
        <li className={cx(styles.item, styles.outline)}>
          <span className={styles.label}>异常设备</span>
          <div className={styles.bar}>
            <div style={{ width: data.offlineRate }} className={styles.progress}>
              <span className={styles.value}>{data?.offLine}</span>
            </div>
          </div>
          <span className={styles.percent}>{data.offlineRate}</span>
        </li>
      </ul>
    </>
  )
}
export default Device
