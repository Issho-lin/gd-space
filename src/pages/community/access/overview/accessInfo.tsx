/*
 * @Author: linqibin
 * @Date: 2022-03-21 10:07:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 15:50:09
 * @Description: 智慧门禁-门禁概览-门禁信息
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { requireImage } from '@/utils/tool'
import styles from './accessInfo.module.less'

const AccessInfo: React.FC<{
  data: {
    deviceTotal: string
    dayFlowTotal: string
  }
}> = ({ data }) => {
  return (
    <ul className={styles.list}>
      <li className={styles.item}>
        <img src={requireImage('@/assets/img/overview/icon-4.png')} alt="" className={styles.img} />
        <div className={styles.info}>
          <span className={styles.name}>门禁总数</span>
          <span className={styles.value}>{data.deviceTotal}</span>
        </div>
      </li>
      <li className={styles.item}>
        <img src={requireImage('@/assets/img/overview/icon-5.png')} alt="" className={styles.img} />
        <div className={styles.info}>
          <span className={styles.name}>今日总流量</span>
          <span className={styles.value}>{data.dayFlowTotal}</span>
        </div>
      </li>
    </ul>
  )
}
export default AccessInfo
