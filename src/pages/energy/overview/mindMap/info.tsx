/*
 * @Author: linqibin
 * @Date: 2024-06-19 18:59:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-20 09:13:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Divider } from 'antd'
import { useMemo } from 'react'
import EnergyLine from './line'
import styles from './info.module.less'
import Property from './property'
import Calculate from './calculate'
import type { ResEnergyLossView } from '@/api/energy/overview'

interface IP {
  subitemId?: string
  treeList: ResEnergyLossView[]
  queryDate: string
  projectId?: number
}
const Info: React.FC<IP> = ({ subitemId, treeList, queryDate, projectId }) => {
  const subItemData = useMemo(() => {
    return treeList.find((v) => `${v.id}` === `${subitemId}`)
  }, [treeList, subitemId])

  return (
    <div className={styles.container} id="edit-model">
      <Property id={subitemId} projectId={projectId} />
      <Divider />
      <Calculate id={subitemId} treeList={treeList} />

      <Divider />
      <div className={styles.box}>
        <div className={styles.header}>
          <div className={styles.title}>损耗信息</div>
        </div>
        <div className={styles.item}>损耗周期：{queryDate ?? '--'}</div>
        <div className={styles.item}>损耗比例：{subItemData?.lossRate}</div>
        <div className={styles.item}>
          损耗量：{subItemData?.lossValue} {subItemData?.basicUnit}
        </div>
      </div>
      <Divider />
      <div className={styles.box}>
        <div className={styles.header}>
          <div className={styles.title}>最近7天的用能数据</div>
        </div>
        <EnergyLine subItemId={subitemId} />
      </div>
    </div>
  )
}
export default Info
