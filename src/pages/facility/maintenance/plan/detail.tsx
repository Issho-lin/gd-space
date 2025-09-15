/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 10:51:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './detail.module.less'
import { Descriptions } from 'antd'
import { Drawer, Table } from '@/components'
import type { MaintenancePlan } from '@/api/facility'
import { FREQUENCY_MAP, assetClassificationSelectedCloumns } from './const'
import { useApi } from '@/hooks'
import { useEffect, useMemo } from 'react'
import type { AssetClassify } from '@/api/facility'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: MaintenancePlan.ResQueryList
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()
  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])
  const filterAssetName = useMemo<string>(() => {
    if (!detailData?.assetClassification) return ''
    const keys = JSON.parse(detailData?.assetClassification ?? [])
    function getName(dataTree: AssetClassify.ResAssetClassifyTree[], arr: any[], num: number) {
      const id = keys[num]
      const target = dataTree.find((item) => item.id === id)
      arr.splice(num, 1, target?.title)
      if (target?.hasChild) getName(target.children as any, arr, num + 1)
    }
    getName(assetClassifyTree, keys, 0)
    return keys.join('/')
  }, [detailData?.assetClassification, assetClassifyTree])
  useEffect(() => {
    console.log(assetClassifyTree)
  }, [assetClassifyTree])
  return (
    <Drawer title="详情" visible={visible} onClose={onClose} width={960}>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>基础设置</div>
      </h2>
      <Descriptions bordered column={4}>
        <Descriptions.Item label="保养计划名称" span={2}>
          {detailData?.planName}
        </Descriptions.Item>
        <Descriptions.Item label="所属项目" span={2}>
          {detailData?.projectName}
        </Descriptions.Item>
        <Descriptions.Item label="预计工时">{detailData?.expectWorkingHours}分</Descriptions.Item>
        <Descriptions.Item label="执行周期">
          {detailData?.period ? FREQUENCY_MAP.get(detailData?.period) : null}
        </Descriptions.Item>
        <Descriptions.Item label="开始日期">{detailData?.startDate}</Descriptions.Item>
        <Descriptions.Item label="结束日期">{detailData?.endDate}</Descriptions.Item>
        <Descriptions.Item label="是否永不过期" span={2}>
          {detailData?.isAlways ? '是' : '否'}
        </Descriptions.Item>
        <Descriptions.Item label="开始时间段">{detailData?.startTime}</Descriptions.Item>
        <Descriptions.Item label="结束时间段">{detailData?.endTime}</Descriptions.Item>
      </Descriptions>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>保养对象</div>
      </h2>
      <Descriptions bordered column={4} style={{ marginBottom: 16 }}>
        <Descriptions.Item label="保养对象" span={1}>
          {!detailData?.objType ? '按品类' : '按设备'}
        </Descriptions.Item>
        <Descriptions.Item label="资产品类" span={3}>
          {filterAssetName}
        </Descriptions.Item>
      </Descriptions>
      <Table
        columns={assetClassificationSelectedCloumns}
        dataSource={detailData?.assetDeviceRequestList ?? []}
        rowKey="id"
        pagination={false}
        scrollY={'500px'}
      />
    </Drawer>
  )
}
export default Detail
