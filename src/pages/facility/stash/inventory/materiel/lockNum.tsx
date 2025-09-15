/*
 * @Author: liuyue
 * @Date: 2023-06-29 14:53:42
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-17 15:47:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Table } from '@/components'
import React, { useEffect } from 'react'
import { lockColumns } from './const'
import { useApi } from '@/hooks'

const LockModel: React.FC<{
  visible: boolean
  onCancel: () => void
  data: any
}> = ({ visible, onCancel, data }) => {
  const {
    StashMaterielInventory: { useMaterielInventoryApi },
  } = useApi('Facility')
  const { lockNumData, fetchLockNum } = useMaterielInventoryApi()

  useEffect(() => {
    if (!visible || !data?.id) return
    fetchLockNum({ stockId: data?.id })
  }, [data?.id, fetchLockNum, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title="查看锁定数量"
      width={480}
      footer={null}
    >
      <Table columns={lockColumns} dataSource={lockNumData || []} rowKey="id" pagination={false} />
    </Modal>
  )
}

export default LockModel
