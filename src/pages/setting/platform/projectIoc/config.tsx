/*
 * @Author: linqibin
 * @Date: 2024-10-29 09:22:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-30 11:27:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select, UploadPicture } from '@components'
import { useProjectStore } from '@store/projects'
import { Form, type FormInstance, Input, Radio } from 'antd'
import { IOC_TYPE_OPTIONS } from './const'
import { useEffect } from 'react'
import { ProjectIoc } from '@/api/setting'
import { useUserStore } from '@store/user'

interface IProps {
  visible: boolean
  isEdit: boolean
  onCancel?: VoidFunction
  form: FormInstance
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const ConfigModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  confirmLoading,
  isEdit,
}) => {
  const projectList = useProjectStore((state) => state.projectList)
  const picType = Form.useWatch('picType', form)
  const imagePath = useUserStore((state) => state.imagePath)
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title="背景配置"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 15 }} onFinish={onFinish}>
        <Form.Item
          label="所属项目"
          name="projectId"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select options={projectList} showSearch optionFilterProp="label" disabled={isEdit} />
        </Form.Item>
        <Form.Item
          label="选择大屏"
          name="iocType"
          rules={[{ required: true, message: '请选择大屏' }]}
        >
          <Select options={IOC_TYPE_OPTIONS} disabled={isEdit} />
        </Form.Item>
        <Form.Item
          label={<span style={{ opacity: 0 }} />}
          colon={false}
          name="picType"
          initialValue={1}
        >
          <Radio.Group>
            <Radio value={1}>图片</Radio>
            <Radio value={2}>3D模型地址</Radio>
          </Radio.Group>
        </Form.Item>
        {picType === 1 ? (
          <Form.Item
            name="picUrl"
            label="背景图"
            extra="只能上传 .jpeg .jpg .png 文件，且不超过10M"
            rules={[{ required: true, message: '请上传图片' }]}
          >
            <UploadPicture
              accept="image/jpeg,image/jpg,image/png"
              maxCount={1}
              uploadUrl={ProjectIoc.uploadUrl}
              imagePath={imagePath}
              maxSize={10 * 1024 * 1024}
            />
          </Form.Item>
        ) : (
          <Form.Item
            name="modelUrl"
            label="模型地址"
            rules={[{ required: true, message: '请输入3D模型地址' }]}
          >
            <Input maxLength={100} showCount />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
export default ConfigModal
