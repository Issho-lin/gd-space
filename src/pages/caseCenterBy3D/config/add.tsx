/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-20 14:05:40
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select, UploadPicture } from '@components'
import { Form, Input } from 'antd'
import { caseTypeOp } from '../const'
import { useUserStore } from '@store/user'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  isView?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, id, confirmLoading, isView }) => {
  const imagePath = useUserStore((state) => state.imagePath)

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑案例' : '新增案例'}
      width={700}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 16 }}
        disabled={!!isView}
        onFinish={(values) => {
          onFinish({
            ...values,
            id,
            thumbnailUrl: values.thumbnailUrl?.[0],
          })
        }}
        style={{ margin: 'auto' }}
      >
        <Form.Item name="caseType" label="类别" rules={[{ required: true, message: '请选择类别' }]}>
          <Select
            options={caseTypeOp?.filter((item) => item.value !== '-1')}
            placeholder="选择类别"
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>

        <Form.Item
          name="caseTitle"
          label="案例标题"
          rules={[{ required: true, message: '请输入案例标题' }]}
          colon={false}
        >
          <Input placeholder="请输入案例标题" maxLength={32} />
        </Form.Item>

        <Form.Item
          name="caseIntroduction"
          label="案例介绍"
          rules={[{ required: true, message: '请输入案例介绍' }]}
          colon={false}
        >
          <Input.TextArea placeholder="请输入案例介绍" rows={4} maxLength={300} />
        </Form.Item>

        <Form.Item
          name={'thumbnailUrl'}
          label="案例缩略图"
          extra="上传格式：png/jpg，大小建议1920*1080"
          rules={[{ required: true, message: '请上传图片' }]}
        >
          <UploadPicture
            maxCount={1}
            uploadUrl={'/platform/ibms/mediaInfoManage/upload'}
            accept="image/jpeg,image/jpg,image/png"
            imagePath={imagePath}
          />
        </Form.Item>

        <Form.Item
          name="caseAddress"
          label="案例地址"
          rules={[{ required: true, message: '请输入案例地址' }]}
          colon={false}
        >
          <Input placeholder="请输入案例地址" maxLength={100} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
