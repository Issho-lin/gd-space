import { Regs } from '@/utils/check'
import { FaceUpload, Modal, Select } from '@components'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { Form, Input, Radio, Space } from 'antd'
import { useEffect, useMemo } from 'react'
import { useConsnt } from './hook'

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  form: FormInstance
  onFinish?: (data: any) => void
  title?: string
  confirmLoading?: boolean
}

const CreateModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  title,
  confirmLoading,
}) => {
  const projectList = useProjectStore((state) => state.projectList)

  const {
    ZoneEnterprise: { useEnterpriseApi },
  } = useApi('Zone')
  const { getEnterprisePages, records } = useEnterpriseApi()

  const enterpriseList = useMemo(() => {
    return records.map((item) => ({ label: item.enterpriseName, value: item.id }))
  }, [records])

  const projectId = Form.useWatch('projectId', form)

  useEffect(() => {
    if (projectId) {
      getEnterprisePages({ pageNum: 1, pageSize: 10000, projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const cardTypeList = useConsnt('card.type', visible)
  const educationTypeList = useConsnt('education.type', visible)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={title}
      centered
      width={748}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 15 }}>
        <Form.Item
          label="所属项目"
          name="projectId"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select
            placeholder="请选择所属项目"
            options={projectList}
            onChange={() => form.resetFields(['enterpriseId'])}
          />
        </Form.Item>
        <Form.Item
          label="所属企业"
          name="enterpriseId"
          rules={[{ required: true, message: '请选择所属企业' }]}
        >
          <Select placeholder="请选择所属企业" options={enterpriseList} />
        </Form.Item>
        <Form.Item
          label="员工姓名"
          name="enterpriseUserName"
          rules={[{ required: true, message: '请输入企业员工姓名' }]}
        >
          <Input placeholder="请输入企业员工姓名" autoComplete="off" maxLength={20} showCount />
        </Form.Item>
        <Form.Item label="性别" name="sex">
          <Radio.Group>
            <Radio value={1}>男</Radio>
            <Radio value={2}>女</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="手机号"
          name="telephone"
          rules={[
            { required: true, message: '请输入手机号' },
            { pattern: Regs.mobile, message: '手机号码格式不正确' },
          ]}
        >
          <Input placeholder="请输入手机号" autoComplete="off" />
        </Form.Item>

        <Form.Item label="证件" required={false}>
          <Space.Compact
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Form.Item
              name="cardType"
              noStyle
              rules={[
                {
                  required: false,
                  message: '请选择证件类型',
                },
              ]}
            >
              <Select
                style={{
                  width: 150,
                }}
                placeholder="请选择证件类型"
                className="certificate-selector"
                options={cardTypeList}
              />
            </Form.Item>
            <Form.Item
              name="cardNo"
              rules={[
                {
                  required: false,
                  message: '请输入证件号码',
                },
              ]}
              noStyle
            >
              <Input
                placeholder="请输入证件号码"
                className="certificate-input"
                autoComplete="off"
                style={{
                  width: 'calc(100% - 150px)',
                }}
              />
            </Form.Item>
          </Space.Compact>
        </Form.Item>
        <Form.Item label="籍贯" name="nativePlace">
          <Input placeholder="请输入籍贯" autoComplete="off" maxLength={100} showCount />
        </Form.Item>
        <Form.Item label="住址" name="address">
          <Input placeholder="请输入住址" autoComplete="off" maxLength={100} showCount />
        </Form.Item>
        <Form.Item label="学历" name="education">
          <Select placeholder="请选择学历" options={educationTypeList} />
        </Form.Item>
        <Form.Item name="employeePhoto" label="员工头像">
          <FaceUpload />
        </Form.Item>
        <Form.Item label="备注" name="remark">
          <Input.TextArea rows={4} maxLength={200} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateModal
