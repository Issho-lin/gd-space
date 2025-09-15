/*
 * @Author: linqibin
 * @Date: 2023-06-29 11:16:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:19:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetLedger } from '@/api/facility'
import { Drawer, Form, UploadFile, Button } from '@/components'
import { Input, Radio, Row, Space } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  confirmLoading?: boolean
}

const mintype = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx']

const ReceieveOrder: React.FC<IP> = ({ visible, onCancel, onOk, confirmLoading }) => {
  const [form] = Form.useForm()

  useEffect(() => {
    if (visible) {
      form.resetFields()
    }
  }, [form, visible])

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
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 20 } }}
        style={{ marginTop: 40 }}
      >
        <Form.Item
          label="确认方式"
          name="checkFlag"
          rules={[{ required: true, message: '请选择确认方式' }]}
          initialValue={1}
        >
          <Radio.Group>
            <Radio value={1}>上门确认</Radio>
            <Radio value={2}>电话确认</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="确认说明" name="handleDesc">
          <Input.TextArea rows={6} showCount maxLength={200} />
        </Form.Item>
        <Form.Item label="确认附件">
          <Row align="top">
            <Form.Item name="files" noStyle>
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
export default ReceieveOrder
