/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-20 15:21:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, Table } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import Title from '../title'
import { adjustBasicColumns, adjustDeviceColumns, adjustSpareColumns } from './const'

interface IP {
  visible: boolean
  onClose?: () => void
  id?: string
}

const AdjustContent: React.FC<IP> = ({ visible, onClose, id }) => {
  const {
    AssetLedger: { useAssetLedgerDetail },
  } = useApi('Facility')
  const {
    getAssetLedgerAdjustRecord,
    baseInfoChangeRecordList,
    extendInfoChangeRecordList,
    relatedDeviceChangeRecordList,
    relatedSparePartsChangeRecordList,
  } = useAssetLedgerDetail()

  useEffect(() => {
    if (!id || !visible) return
    getAssetLedgerAdjustRecord({ id })
  }, [getAssetLedgerAdjustRecord, id, visible])
  return (
    <Drawer open={visible} title="调整内容" width={980} onClose={onClose}>
      <Title name="基本信息" />
      <Table
        rowKey="id"
        columns={adjustBasicColumns}
        dataSource={baseInfoChangeRecordList}
        pagination={false}
      />
      <Title name="拓展信息" />
      <Table
        rowKey="id"
        columns={adjustBasicColumns}
        dataSource={extendInfoChangeRecordList}
        pagination={false}
      />
      <Title name="关联设备" />
      <Table
        rowKey="id"
        columns={adjustDeviceColumns}
        dataSource={relatedDeviceChangeRecordList}
        pagination={false}
      />
      <Title name="关联备件" />
      <Table
        rowKey="id"
        columns={adjustSpareColumns}
        dataSource={relatedSparePartsChangeRecordList}
        pagination={false}
        order
      />
    </Drawer>
  )
}
export default AdjustContent
