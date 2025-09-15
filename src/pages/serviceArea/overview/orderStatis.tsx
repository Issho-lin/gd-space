/*
 * @Author: linqibin
 * @Date: 2025-05-19 09:30:11
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-06 17:16:47
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@hooks'
import styles from './ordeStatis.vw.module.less'
import { useEffect } from 'react'

const OrderStatis: React.FC = () => {
  const { useServiceAreaOverviewApi } = useApi('ServiceArea')
  const { getWorkOrderStatusCount, workOrderStatis } = useServiceAreaOverviewApi()

  useEffect(() => {
    getWorkOrderStatusCount()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={styles.row}>
      <div className={styles.circle}>
        <span className={styles.value}>{workOrderStatis.total}</span>
        <span className={styles.label}>总量</span>
      </div>
      <div className={styles.circle}>
        <span className={styles.value}>{workOrderStatis.completed}</span>
        <span className={styles.label}>已完成</span>
      </div>
      <div className={styles.circle}>
        <span className={styles.value}>{workOrderStatis.processing}</span>
        <span className={styles.label}>处理中</span>
      </div>
      <div className={styles.circle}>
        <span className={styles.value}>{workOrderStatis.processing}</span>
        <span className={styles.label}>未接单</span>
      </div>
    </div>
  )
}
export default OrderStatis
