/*
 * @Author: linqibin
 * @Date: 2023-06-06 10:45:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-25 16:57:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { AssetBrand } from '@/api/facility'
import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import { Input, Rate } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  form: FormInstance
  onCancel?: () => void
  id?: number
  onFinish?: (values: AssetBrand.ReqAddOrUpdateAssetBrand) => void
  confirmLoading?: boolean
}

const AddBrand: React.FC<IP> = ({ visible, form, onCancel, id, onFinish, confirmLoading }) => {
  const handleFinish = (values: AssetBrand.ReqAddOrUpdateAssetBrand) => {
    onFinish?.({
      ...values,
      id,
    })
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      title={`${!!id ? '编辑' : '新增'}品牌`}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
      >
        <Form.Item label="品牌名称" name="brandName" rules={[{ required: true }]}>
          <Input placeholder="请输入品牌名称" maxLength={50} />
        </Form.Item>
        <Form.Item label="品牌等级" name="brandGrade" rules={[{ required: true }]}>
          <Rate style={{ transform: 'translate(10px, -3px)' }} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddBrand
