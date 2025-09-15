/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:09:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 16:17:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import styles from './index.module.less'
import { useCallback, useEffect, useState } from 'react'
import Filter from './filter'
import Pie from './pie'
import Line from './line'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const FacilityOverview: React.FC = () => {
  const {
    AssetOverview: { useOverview },
  } = useApi('Facility')
  const { statistics, assetOverview, fetchAssetOverview, fetchMaintenanceRate, maintenanceRate } =
    useOverview()

  const [filter, setFilter] = useState<any>({})

  const onFinish = useCallback((v) => {
    console.log({ ...v })
    setFilter({ ...v })
  }, [])

  useEffect(() => {
    if (!filter.projectId) {
      return
    }
    fetchAssetOverview({ ...filter })
  }, [fetchAssetOverview, filter, filter.projectId])

  useEffect(() => {
    if (!filter.projectId) {
      return
    }
    fetchMaintenanceRate({ ...filter })
  }, [fetchMaintenanceRate, filter, filter.projectId])

  return (
    <Main>
      <Filter onFinish={onFinish} />
      <div className={styles.statics}>
        <div className={styles.item}>
          <div className={styles.value}>{statistics?.total || '-'}</div>
          <div className={styles.title}>资产总数</div>
        </div>
        <div className={styles.item}>
          <div className={styles.value}>{statistics?.retiredCount || '-'}</div>
          <div className={styles.title}>报废资产数</div>
        </div>
      </div>
      <div className={styles.chart}>
        <div className={styles.item}>
          <div className={styles.title}>设备资产使用状态</div>

          <div className={styles.pie}>
            <Pie data={assetOverview} />
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.title}>设备资产维修占比</div>

          <div className={styles.line}>
            <Line data={maintenanceRate} />
          </div>
        </div>
      </div>
    </Main>
  )
}
export default FacilityOverview
