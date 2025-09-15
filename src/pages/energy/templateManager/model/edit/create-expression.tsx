import { EnergyGraph } from '@/api/energy'
import { Form } from '@components'
import { FormInstance, Input, Modal, Select } from 'antd'
import { ExpressionKey } from './expression'
interface IP {
  form: FormInstance
  visible: boolean
  treeList: EnergyGraph.ResGraphModelTreeData[]
  getContainer?: () => HTMLElement
  onCancel?: VoidFunction
  onFinish?: VoidFunction
}
const CreateExpression: React.FC<IP> = ({
  visible,
  onCancel,
  getContainer,
  form,
  onFinish,
  treeList,
}) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title="新增表达式"
      onOk={form.submit}
      getContainer={getContainer}
    >
      <Form
        style={{ padding: '0 20px' }}
        form={form}
        onFinish={onFinish}
        initialValues={{ type: ExpressionKey.SUBITEM }}
      >
        <Form.Item label="类型" name="type" required={true}>
          <Select>
            <Select.Option value={ExpressionKey.SUBITEM}>模型</Select.Option>
            <Select.Option value={ExpressionKey.OPERATOR}>运算符</Select.Option>
            <Select.Option value={ExpressionKey.CUSTOM}>自定义</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item noStyle shouldUpdate={(prev, cur) => prev.type !== cur.type}>
          {({ getFieldValue }) => {
            const type = getFieldValue('type')
            if (type === ExpressionKey.SUBITEM) {
              return (
                <Form.Item
                  label="元素"
                  name="val"
                  required={true}
                  rules={[{ required: true, message: '请选择模型分项' }]}
                >
                  <Select placeholder="选择模型分项">
                    {treeList.map((i) => (
                      <Select.Option key={i.id} value={i.id}>
                        {i.subItemName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              )
            }
            if (type === ExpressionKey.OPERATOR) {
              return (
                <Form.Item
                  label="元素"
                  name="val"
                  rules={[{ required: true, message: '请选择运算符' }]}
                >
                  <Select placeholder="选择运算符">
                    <Select.Option value={',+,'}>+</Select.Option>
                    <Select.Option value={',-,'}>-</Select.Option>
                    <Select.Option value={',*,'}>*</Select.Option>
                    <Select.Option value={',/,'}>/</Select.Option>
                    <Select.Option value={',(,'}>(</Select.Option>
                    <Select.Option value={',),'}>)</Select.Option>
                  </Select>
                </Form.Item>
              )
            }
            if (type === ExpressionKey.CUSTOM) {
              return (
                <Form.Item
                  label="元素"
                  name="val"
                  required={true}
                  rules={[{ required: true, message: '请输入自定义内容' }]}
                >
                  <Input maxLength={20} placeholder="输入自定义内容" />
                </Form.Item>
              )
            }
            return <></>
          }}
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateExpression
