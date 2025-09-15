/*
 * @Author: liuyue
 * @Date: 2024-11-21 16:15:50
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 14:31:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal, UploadPicture } from '@components'
import { useUserStore } from '@store/user'
import { Form, Input, Select } from 'antd'

const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  projectOptions: OptionsType[]
}> = ({ onFinish, form, onOk, onCancel, showModal, id, projectOptions, confirmLoading }) => {
  const imagePath = useUserStore((state) => state.imagePath)
  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑图元' : '新增图元'}
      width={800}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={(v) =>
          onFinish({
            ...v,
            path: v?.path?.[0],
            id,
          })
        }
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['title']}
          label={'标题'}
          rules={[{ required: true, message: '请输入图元标题名称' }]}
          colon={false}
        >
          <Input placeholder={'请输入图元标题名称'} maxLength={50} showCount />
        </Form.Item>
        <Form.Item
          name="projectId"
          label="所属项目"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select
            placeholder="请选择项目"
            options={projectOptions}
            showSearch
            optionFilterProp="label"
            disabled={!!id}
          />
        </Form.Item>
        <Form.Item
          name={['path']}
          label="上传图片"
          extra="请上传 大小不超过 5MB 格式为png/jpg/jpeg/svg/bmp/gif 的文件"
          rules={[{ required: true, message: '请上传图片' }]}
        >
          <UploadPicture
            maxCount={1}
            uploadUrl={'/platform/ibms/mediaInfoManage/upload'}
            accept="image/jpeg,image/jpg,image/png,image/svg,image/bmp,image/gif"
            imagePath={imagePath}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
