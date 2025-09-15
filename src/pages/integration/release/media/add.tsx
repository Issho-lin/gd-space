/*
 * @Author: linqibin
 * @Date: 2023-01-12 11:15:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-11 15:03:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { useCallback, useEffect } from 'react'
import Uploader from './upload'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  typeOpt: OptionsType[]
  projOpt: OptionsType[]
  onFinish?: (v: any) => void
  operateType: string
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({
  visible,
  onCancel,
  form,
  typeOpt,
  projOpt,
  onFinish,
  operateType,
  confirmLoading
}) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [visible, form])

  const handleFinish = useCallback(
    (v: any) => {
      const id = form.getFieldValue('id')
      const projectName = projOpt.find((item) => item.value === v.projectId)?.label
      onFinish?.({
        ...v,
        projectName,
        id,
      })
    },
    [form, onFinish, projOpt],
  )
  return (
    <Modal
      width={460}
      title={operateType === 'add' ? '新增' : '编辑'}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={handleFinish}>
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目名称' }]}
        >
          <Select placeholder="请选择项目名称" style={{ width: 280 }} options={projOpt} />
        </Form.Item>
        <Form.Item label="节目名称" name="mediaName" rules={[{ required: true }]}>
          <Input placeholder="请输入节目名称" style={{ width: 280 }} maxLength={50} />
        </Form.Item>
        <Form.Item
          label="节目分类"
          name="mediaTypeId"
          rules={[{ required: true, message: '请选择节目分类' }]}
        >
          <Select placeholder="请选择节目分类" style={{ width: 280 }} options={typeOpt} />
        </Form.Item>
        <Form.Item
          label="播放文件"
          name="fileUrl"
          // rules={[{ required: true, message: '请上传播放文件' }]}
        >
          <Uploader />
        </Form.Item>
        <Form.Item label="文件内容" name="mediaInfo">
          <Input.TextArea
            placeholder="请输入文件内容"
            rows={3}
            style={{ width: 280 }}
            maxLength={300}
          />
        </Form.Item>
        <Form.Item label="备注" name="remark">
          <Input.TextArea
            placeholder="请输入备注"
            rows={3}
            style={{ width: 280 }}
            maxLength={300}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
