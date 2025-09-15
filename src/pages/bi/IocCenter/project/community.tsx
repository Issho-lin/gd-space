/*
 * @Author: linqibin
 * @Date: 2022-06-06 11:04:31
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-21 14:17:37
 * @Description: 社区概况
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo } from 'react'
import StatisCard from './card'
import styles from './community.vw.module.less'

type PropsType = {
  data?: {
    ownerNum?: string
    tenantNum?: string
    projectArea?: string
    regionInfo?: string
    tempTotal?: string
  }
}

const Community: React.FC<PropsType> = ({ data }) => {
  const statis = useMemo(() => {
    return [
      {
        label: '业主(含家属)',
        value: data?.ownerNum,
      },
      {
        label: '租户',
        value: data?.tenantNum,
      },
      {
        label: '今日来访',
        value: data?.tempTotal,
      },
    ]
  }, [data])
  return (
    <div className={styles.community}>
      <StatisCard data={statis} />
      <ul className={styles.address}>
        <li className={styles['address-item']}>社区面积：{data?.projectArea || '--'}㎡</li>
        <li className={styles['address-item']}>社区地址：{data?.regionInfo || '--'}</li>
      </ul>
    </div>
  )
}
export default Community
