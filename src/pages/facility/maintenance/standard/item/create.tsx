import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Regs } from '@/utils/check'
import { Input, Row, Col, Cascader } from 'antd'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
import { INPUT_TYPE_OPTIONS, PERIOD_OPTIONS } from '../const'
import RenderField from './renderField'
interface IProps {
  form: FormInstanceType
  visible: boolean
  onClose: () => void
  onFinish: (v: any) => void
  id?: number
  assetTree: AssetClassifyAssetTree[]
  projectOptions: OptionsType[]
  num: number
  confirmLoading?: boolean
}
const CreateForm: React.FC<IProps> = ({
  form,
  onFinish,
  onClose,
  visible,
  assetTree,
  projectOptions,
  num,
  confirmLoading
}) => {
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      footer={num === 3 ? null : undefined}
      width={780}
      title={num === 2 ? '编辑保养项' : num === 1 ? '新增保养项' : '查看保养项'}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layoutMode="vertical"
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="项目"
              name="projectId"
              rules={[{ required: true, message: '请选择项目' }]}
            >
              <Select
                disabled={num === 3 || num === 2}
                placeholder="请选择项目"
                options={projectOptions}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="资产品类"
              name="assetClassificationId"
              rules={[{ required: true, message: '请选择资产品类' }]}
            >
              <Cascader
                disabled={num === 3 || num === 2}
                options={assetTree}
                placeholder="请选择资产品类"
                maxTagCount="responsive"
                showCheckedStrategy={Cascader.SHOW_PARENT}
              />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item
              label="检查项"
              name="name"
              rules={[
                { required: true, message: '请输入检查项' },
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 30, message: '最长30个字符' },
              ]}
            >
              <Input disabled={num === 3} autoComplete="off" placeholder="请输入检查项" />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="保养周期"
              name="period"
              rules={[{ required: true, message: '请选择保养周期' }]}
            >
              <Select disabled={num === 3} placeholder="请选择保养周期" options={PERIOD_OPTIONS} />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="输入类型"
              name="inputType"
              rules={[{ required: true, message: '请选择输入类型' }]}
            >
              <Select
                disabled={num === 3}
                placeholder="请输入输入类型"
                options={INPUT_TYPE_OPTIONS}
              />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item noStyle shouldUpdate={(prev, cur) => prev.inputType !== cur.inputType}>
          {({ getFieldValue }) => {
            const fieldType = getFieldValue('inputType')
            return <RenderField form={form} fieldType={fieldType} num={num} />
          }}
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateForm
