import { Button, Form, Modal, UploadFile } from '@/components'
import type { FormInstance } from 'antd'
import { Input, Radio, Space } from 'antd'
import { APP_TYPE_OPTIONS, UPFATE_TYPE_OPTIONS } from './const'
import { UPLOAD_APP_PACKAGE_URL } from '@/api/operate/version'
import { UploadOutlined } from '@ant-design/icons'
import styles from './create.module.less'
import { useEffect } from 'react'

const UploadUrl: React.FC<{
  value?: string
  onChange?: (v: string) => void
}> = ({ value, onChange }) => {
  return (
    <UploadFile
      uploadUrl={UPLOAD_APP_PACKAGE_URL}
      maxCount={1}
      accept="application/vnd.android.package-archive"
      value={value}
      onChange={onChange}
    >
      <Space>
        <Input
          style={{ width: 265 }}
          onClick={(e) => e.stopPropagation()}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
        <Button type="dashed" className={styles['upload-button']} icon={<UploadOutlined />}>
          上传
        </Button>
      </Space>
    </UploadFile>
  )
}

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  form?: FormInstance
  onFinish?: (values: any) => void
  id?: string
  confirmLoading: boolean
}

const CreateVersion: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  id,
  confirmLoading,
}) => {
  useEffect(() => {
    if (!visible) {
      form?.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      width={660}
      open={visible}
      title={!id ? '新建版本' : '编辑版本'}
      onCancel={onCancel}
      onOk={() => form?.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          label="系统类型"
          name="appType"
          rules={[{ required: true, message: '请选择系统类型' }]}
        >
          <Radio.Group>
            {APP_TYPE_OPTIONS.map((item) => (
              <Radio key={item.value} value={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        <Form.Item label="版本名称" name="versionName" rules={[{ required: true }]}>
          <Input maxLength={10} showCount />
        </Form.Item>
        <Form.Item label="版本号" name="versionNumber" rules={[{ required: true }]}>
          <Input maxLength={10} showCount />
        </Form.Item>
        <Form.Item label="更新内容" name="details" rules={[{ required: true }]}>
          <Input.TextArea rows={4} maxLength={200} showCount />
        </Form.Item>
        <Form.Item label="App链接" name="url" rules={[{ required: true }]}>
          <UploadUrl />
        </Form.Item>
        <Form.Item label="更新类型" name="updateType" rules={[{ required: true }]}>
          <Radio.Group>
            {UPFATE_TYPE_OPTIONS.map((item) => (
              <Radio key={item.value} value={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateVersion
