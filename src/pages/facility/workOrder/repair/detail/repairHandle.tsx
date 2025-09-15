/*
 * @Author: linqibin
 * @Date: 2023-06-29 14:10:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:21:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Drawer, Form, Table, UploadFile } from '@/components'
import { Input, Row, Space } from 'antd'
import { useEffect } from 'react'
import RepairType from './repairType'
import RepairPerson from './repairPerson'
import { useApi, useLocation } from '@/hooks'
import { repairMaterialColumns } from './const'
import { AssetLedger } from '@/api/facility'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  confirmLoading?: boolean
}

const mintype = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx']

const RepairHandle: React.FC<IP> = ({ visible, onCancel, onOk, confirmLoading }) => {
  const { query } = useLocation()

  const {
    WorkOrderRepair: { useRepairOrderHandle },
  } = useApi('Facility')
  const {
    getRepairOrderHandleList,
    workRepairCheckVO,
    materialsRecordInfoVOList,
    workRepairCheckStaffRecordsVO,
  } = useRepairOrderHandle()

  const [form] = Form.useForm()

  useEffect(() => {
    if (!visible) {
      form.setFieldsValue({
        type: undefined,
        person: undefined,
      })
    }
  }, [form, visible])

  useEffect(() => {
    if (!visible || !query.id) {
      return
    }
    getRepairOrderHandleList({
      id: +query.id,
    })
  }, [getRepairOrderHandleList, query.id, visible])

  useEffect(() => {
    form.setFieldsValue({
      repairTypeList: workRepairCheckVO?.repairTypeList,
      repairPersonList: workRepairCheckStaffRecordsVO?.repairPersonList,
    })
  }, [form, workRepairCheckStaffRecordsVO?.repairPersonList, workRepairCheckVO?.repairTypeList])

  const onSubmit = (values: any) => {
    onOk?.({
      ...values,
      attachmentList: values.attachmentList?.map((item: any) => ({
        fileName: item.name,
        filePath: item.url,
      })),
    })
  }

  return (
    <Drawer
      title="取消"
      open={visible}
      onClose={onCancel}
      width={660}
      forceRender={false}
      extra={
        <Space>
          <Button type="primary" onClick={() => form.submit()} loading={confirmLoading}>
            确定
          </Button>
        </Space>
      }
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ marginTop: 40 }}
        layoutMode="vertical"
      >
        <Form.Item
          label={
            <Row justify="space-between" style={{ width: '100%' }}>
              <span>维修类型</span>
            </Row>
          }
          style={{ marginBottom: 30 }}
          name="repairTypeList"
          rules={[{ required: true, message: '请添加维修类型' }]}
        >
          <RepairType />
        </Form.Item>
        <Form.Item
          label={
            <Row justify="space-between" style={{ width: '100%' }}>
              <span>维修人员</span>
              {/* <span>实际总工时：111分钟</span> */}
            </Row>
          }
          style={{ marginBottom: 30 }}
          name="repairPersonList"
          rules={[{ required: true, message: '请添加维修人员' }]}
        >
          <RepairPerson />
        </Form.Item>
        <Form.Item label="维修材料">
          <Table
            rowKey="id"
            columns={repairMaterialColumns}
            dataSource={materialsRecordInfoVOList}
            pagination={false}
          />
        </Form.Item>
        <Form.Item name="handleDesc" label="补充说明" style={{ marginBottom: 30 }}>
          <Input.TextArea rows={6} showCount={true} maxLength={200} />
        </Form.Item>
        <Form.Item label="附件" style={{ marginBottom: 30 }}>
          <Row align="top">
            <Form.Item name="attachmentList" noStyle>
              <UploadFile
                maxCount={3}
                withName={true}
                uploadUrl={AssetLedger.AssetLedgerUploadUrl}
                mintype={mintype}
                maxSize={2 * 1024 * 1024}
              />
            </Form.Item>
            <span style={{ position: 'absolute', left: 120, top: 4 }}>单个附件不超过2MB</span>
          </Row>
        </Form.Item>
      </Form>
    </Drawer>
  )
}
export default RepairHandle
