/*
 * @Author: linqibin
 * @Date: 2024-03-08 16:55:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:32:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Modal, Table } from '@components'
import { useColumn } from '@hooks'
import type { FormInstance } from 'antd'
import { Input, Row, Switch } from 'antd'
import BindModel from './bind'
import { useEffect, useState } from 'react'
import type { ResPassengerConfigDevice } from '@/api/integration/flow'
import { initCodes } from './const'

interface IProps {
  visible: boolean
  onCancel?: () => void
  confirmLoading?: boolean
  onFinish?: (data: any) => void
  form?: FormInstance
  projectId?: number
  title: string
  code?: string
}

const ModelList: React.FC<{
  projectId?: number
  value?: ResPassengerConfigDevice[]
  onChange?: (v: ResPassengerConfigDevice[]) => void
}> = ({ projectId, value, onChange }) => {
  const onDelete = (_t: string, record: ResPassengerConfigDevice) => {
    onChange?.(value?.filter((item) => item.deviceCode !== record.deviceCode) ?? [])
  }

  const [columns] = useColumn({
    _columns: [
      { key: 'deviceName', title: '设备名称', ellipsis: true },
      { key: 'deviceId', title: '设备ID', ellipsis: true },
      { key: 'typeName', title: '设备类型' },
    ],
    admin: true,
    actions: ['delete'],
    fixed: 'right',
    width: 80,
    onClick: onDelete,
  })

  const [visible, setVisible] = useState(false)

  const onAdd = () => {
    setVisible(true)
  }

  const onOk = (data: ResPassengerConfigDevice[]) => {
    onChange?.(
      data.map((item) => ({
        deviceCode: item.deviceCode,
        deviceId: item.deviceId,
        deviceName: item.deviceName,
        typeCode: item.typeCode,
        typeName: item.typeName,
      })),
    )
  }

  return (
    <>
      <Table
        rowKey="deviceCode"
        columns={columns}
        dataSource={value ?? []}
        pagination={false}
        scrollY={300}
      />
      <Row justify="space-between" align="middle" style={{ marginTop: 10 }}>
        <Button icon="add" className="sub-primary-button-dashed" onClick={onAdd}>
          关联设备
        </Button>
        <div>
          共 <i className="primary-text">{value?.length ?? 0}</i> 个设备
        </div>
      </Row>
      <BindModel
        visible={visible}
        onCancel={() => setVisible(false)}
        projectId={projectId}
        onOk={onOk}
        value={value}
      />
    </>
  )
}

const CreateForm: React.FC<IProps> = ({
  visible,
  onCancel,
  confirmLoading,
  form,
  onFinish,
  projectId,
  title,
  code,
}) => {
  const onSubmit = (values: any) => {
    onFinish?.({
      ...values,
      showStatus: +values.showStatus,
      sort: +values.sort,
    })
  }
  useEffect(() => {
    if (!visible) {
      form?.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      open={visible}
      title={title}
      onCancel={onCancel}
      width={820}
      confirmLoading={confirmLoading}
      onOk={() => form?.submit()}
      centered
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 5 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item label="统计指标" name="statisticalIndicatorName" rules={[{ required: true }]}>
          <Input
            autoComplete="off"
            placeholder="请输入统计指标"
            disabled={!!code && initCodes.has(code)}
          />
        </Form.Item>
        <Form.Item
          label="统计设备"
          name="deviceList"
          rules={[{ required: true, message: '请选择统计设备' }]}
        >
          <ModelList projectId={projectId} />
        </Form.Item>
        <Form.Item label="排序" name="sort" rules={[{ required: true }]}>
          <Input autoComplete="off" placeholder="请输入排序" />
        </Form.Item>
        <Form.Item label="运行显示" name="showStatus">
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateForm
