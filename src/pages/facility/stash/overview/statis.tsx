/*
 * @Author: linqibin
 * @Date: 2023-08-03 10:03:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 12:00:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResStashBasicStatistics } from '@/api/facility/stash/overview'
import styles from './statis.module.less'

interface IProps {
  data?: ResStashBasicStatistics
}

const StatisCardNew: React.FC<IProps> = ({ data }) => {
  return (
    <div className={styles.static}>
      <div className={styles.item}>
        <div className={styles.label}>库存总数</div>
        <div className={styles.value}>{data ? Number(data.stockQty).toLocaleString() : '--'}</div>
      </div>
      <div className={styles.item}>
        <div className={styles.label}>物料种类</div>
        <div className={styles.value}>
          {data ? Number(data.classificationQty).toLocaleString() : '--'}
        </div>
      </div>
      {/* <div className={styles.item}>
        <div className={styles.label}>库存总价值</div>
        <div className={styles.value}>{Number(1627801).toLocaleString()}</div>
      </div> */}
      <div className={styles.item}>
        <div className={styles.label}>易耗品</div>
        <div className={styles.value}>
          {data ? Number(data.consumablesQty).toLocaleString() : '--'}
        </div>
        {/* <div className={styles.value2}>
          <div className={styles['value2-item']}>
            <span>数量</span>
            <i>12</i>
          </div>
          <div className={styles['value2-item']}>
            <span>价值</span>
            <i>180000</i>
          </div>
        </div> */}
      </div>
      <div className={styles.item}>
        <div className={styles.label}>非易耗品</div>
        <div className={styles.value}>
          {data ? Number(data.nonConsumablesQty).toLocaleString() : '--'}
        </div>
        {/* <div className={styles.value2}>
          <div className={styles['value2-item']}>
            <span>数量</span>
            <i>12</i>
          </div>
          <div className={styles['value2-item']}>
            <span>价值</span>
            <i>180000</i>
          </div>
        </div> */}
      </div>
    </div>
  )
}
export default StatisCardNew
