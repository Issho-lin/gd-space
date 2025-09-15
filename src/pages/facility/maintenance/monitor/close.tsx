import { Modal, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Regs } from '@/utils/check'
import { Select, Input } from 'antd'
import { useCallback, useEffect } from 'react'
type PropsType = {
  visible: boolean
  form: FormInstanceType
  onClose: () => void
  onFinish: (v: any) => void
  confirmLoading?: boolean
}
const CloseTask: React.FC<PropsType> = ({ visible, onClose, form, onFinish, confirmLoading }) => {
  const {
    InspectionType: { useInspectionTypeApi },
  } = useApi('Facility')
  const { typeOptions, queryTypeApi } = useInspectionTypeApi()
  useEffect(() => {
    queryTypeApi({ bussType: 2, businessType: 2 })
  }, [queryTypeApi])
  const onFormFinish = useCallback(
    (values: any) => {
      const closeType = values.closeType
      const params = {
        ...values,
        closeType: closeType?.value,
        closeTypeName: closeType?.label,
        operatorType: 4,
        bussType: 2,
      }
      onFinish(params)
    },
    [onFinish],
  )
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      width={780}
      title="关闭申请"
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFormFinish}
        style={{
          margin: 'auto',
          paddingRight: 20,
        }}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 18 } }}
      >
        <Form.Item
          name="closeType"
          label="关闭类型"
          rules={[{ required: true, message: '必填项' }]}
        >
          <Select placeholder="请选择关闭类型" labelInValue options={typeOptions} />
        </Form.Item>
        <Form.Item
          label="关闭原因"
          name="closeReason"
          rules={[
            { required: true, message: '必填项' },
            { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
            { max: 100, message: '最长100个字符' },
          ]}
        >
          <Input.TextArea rows={6} maxLength={100} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CloseTask
