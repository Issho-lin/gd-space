import { FormInstance, Input } from 'antd'
import { Form, Modal, Select } from '@components'
import { Regs } from '@/utils/check'
import { useApi } from '@hooks'
import { useCallback, useEffect, useMemo } from 'react'

interface IP {
  visible: boolean
  loading: boolean
  form: FormInstance
  projectId?: number
  onFinish?: VoidFunction
  onCancel?: VoidFunction
}
export interface FieldType {
  templateName: string
  energyTypeId: number
}
const CreateForm: React.FC<IP> = ({ loading, onFinish, onCancel, visible, form, projectId }) => {
  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi } = useEnergyTypeCfgApi()
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId })
    }
  }, [queryEnergyApi.run, projectId])

  const energyOptions = useMemo(() => {
    return pageData?.map((v) => ({ label: v.typeName, value: v.id }))
  }, [pageData])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <Modal
      title="从空白模板创建"
      open={visible}
      onOk={() => form.submit()}
      onCancel={onCancel}
      confirmLoading={loading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={onFinish}
      >
        <Form.Item<FieldType>
          label="模板名称"
          name="templateName"
          rules={[
            { required: true, message: '请输入模板名称' },
            { max: 20, message: '限制20个字符以内' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input autoComplete="off" placeholder="请输入模板名称" />
        </Form.Item>
        <Form.Item<FieldType>
          label="能源类型"
          name="energyTypeId"
          rules={[{ required: true, message: '请选择能源类型' }]}
        >
          <Select options={energyOptions} placeholder="请选择能源类型" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateForm
