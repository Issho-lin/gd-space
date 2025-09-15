/*
 * @Author: linqibin
 * @Date: 2024-09-23 14:24:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-18 10:42:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { UPLOAD_EMAP_URL } from '@/api/setting/platform/electronicMap'
import { Modal, Select, UploadFile } from '@components'
import { useProjectStore } from '@store/projects'
import { useUserStore } from '@store/user'
import { Form, type FormInstance, Image } from 'antd'
import { useEffect } from 'react'

interface IPrpos {
  visible: boolean
  onCancel?: VoidFunction
  form: FormInstance
  onFinish?: (values: any) => void
  title?: string
  confirmLoading?: boolean
}

const CreateModal: React.FC<IPrpos> = ({
  visible,
  onCancel,
  form,
  onFinish,
  title = '项目地图',
  confirmLoading,
}) => {
  const projectList = useProjectStore((state) => state.projectList)
  const imagePath = useUserStore((state) => state.imagePath)

  const projectMapUrl = Form.useWatch('projectMapUrl', form)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      title={title}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 5 }} wrapperCol={{ span: 16 }}>
        <Form.Item
          label="所属项目"
          name="projectId"
          rules={[{ required: true, message: '请选择所属项目' }]}
        >
          <Select options={projectList} />
        </Form.Item>
        <Form.Item
          label="项目地图"
          name="projectMapUrl"
          rules={[
            {
              required: true,
              message: '请上传项目地图',
            },
          ]}
          extra="只能上传 .jpeg .jpg .png 文件，且不超过10M"
        >
          <UploadFile
            maxCount={1}
            mintype={['jpeg', 'jpg', 'png', 'svg']}
            uploadUrl={UPLOAD_EMAP_URL}
            maxSize={10 * 1024 * 1024}
            compressor={0.4}
            imagePath={imagePath}
          />
        </Form.Item>
        {!!projectMapUrl && (
          <Form.Item label={<span />} colon={false}>
            <Image
              src={imagePath + projectMapUrl}
              preview={{
                src: imagePath + projectMapUrl,
              }}
              height={200}
            />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
export default CreateModal
