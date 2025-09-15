/*
 * @Author: linqibin
 * @Date: 2024-08-26 10:03:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-02 15:44:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Descriptions, Drawer, SubTitle, Table } from '@components'
import { meterTaskColumns, planInfoColumns } from './const'
import { useState } from 'react'
import ApproveModal from './approve'
import { Form } from 'antd'
import type { ResMeterReadingRecord } from '@/api/energy/meterReading/record'
import { useApi } from '@hooks'

interface IProps {
  visible: boolean
  onClose: () => void
  data?: ResMeterReadingRecord
  onSuccess?: () => void
}
const DetailModal: React.FC<IProps> = ({ visible, onClose, data, onSuccess }) => {
  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()
  const { useMeterRecordApi } = useApi('MeterReadingRecord')
  const { approvedMeterRecord, confirmLoading } = useMeterRecordApi()
  const onFinish = (v: any) => {
    console.log(v)
    if (!data) {
      return
    }
    approvedMeterRecord(
      [
        {
          id: data.id,
          remark: v.remark,
        },
      ],
      v.approveResult,
    ).then(() => {
      onSuccess?.()
      setShowModal(false)
    })
  }
  return (
    <Drawer
      open={visible}
      onClose={onClose}
      title="抄表记录详情"
      width={800}
      extra={
        data?.hasCheckPermissions && data.checkStatus === 1 ? (
          <Button type="primary" icon="submit" onClick={() => setShowModal(true)}>
            审核
          </Button>
        ) : null
      }
    >
      <SubTitle style={{ padding: '20px 0' }}>计划信息</SubTitle>
      <Descriptions>
        {planInfoColumns.map((item) => (
          <Descriptions.Item key={item.key} span={item.span} label={item.title}>
            {item.render ? item.render(data?.[item.key]) : data?.[item.key] ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ padding: '40px 0 20px' }}>抄表任务</SubTitle>
      <Table
        rowKey="id"
        columns={meterTaskColumns}
        dataSource={data?.subTaskList ?? []}
        pagination={false}
      />
      <ApproveModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={confirmLoading}
      />
    </Drawer>
  )
}
export default DetailModal
