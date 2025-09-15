/*
 * @Author: liuyue
 * @Date:  2023-01-13 16:40:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:44:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, Modal, Table } from '@/components'
import { DetailMain, DetailTop } from './const'

export const Detail: React.FC<{
  visible?: boolean
  onClose?: () => void
  data: any
  detailInfo: any
  loading?: boolean
}> = ({ visible, onClose, data, detailInfo, loading }) => {
  return (
    <Modal
      open={visible}
      title="详情"
      width={760}
      onCancel={onClose}
      centered
      footer={[
        <Button key={1} type="primary" onClick={onClose}>
          关闭
        </Button>,
      ]}
    >
      <Table columns={DetailTop} dataSource={detailInfo || []} pagination={false} rowKey="id" />
      <div style={{ marginBottom: 20 }} />
      {visible && (
        <Table
          columns={DetailMain}
          dataSource={data || []}
          order
          pagination={false}
          rowKey="id"
          scrollY={data.length > 8 ? 380 : null}
          loading={loading}
        />
      )}
    </Modal>
  )
}
