import type { FormInstance } from 'antd'
import { Modal, Form, Select } from '@/components'
import { Input, Button, Flex } from 'antd'
import { fieldOpt, initFieldOpt } from '@/constans/enery'

import { DeleteOutlined, PlusCircleOutlined } from '@ant-design/icons'
import { Regs } from '@/utils/check'

interface IProps {
  visible: boolean
  editId?: number
  form: FormInstance
  confirmLoading?: boolean
  onCancel?: () => void
  onFinish?: (values: FieldType) => void
}

export type FieldType = {
  initializeType: 0 | 1
  fieldName: string
  fieldCode: string
  fieldType: 0 | 1 | 2 | 3 | 4 | 5 | 6
  unit: string
  options?: { optionVal: string }[]
}
const createField: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  editId,
}) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={editId !== undefined ? '编辑' : '新增'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={onFinish}
      >
        <Form.Item<FieldType> label="初始化类型" name="initializeType" initialValue={0} required>
          <Select options={initFieldOpt} />
        </Form.Item>
        <Form.Item<FieldType>
          label="字段名称"
          name="fieldName"
          rules={[
            { required: true, message: '请输入字段名称' },
            { max: 20, message: '限制20个字符以内' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input autoComplete="off" placeholder="输入字段名称" />
        </Form.Item>
        <Form.Item<FieldType>
          label="字段编码"
          name="fieldCode"
          rules={[
            { required: true, message: '请输入字段编码' },
            { max: 20, message: '限制20个字符以内' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input disabled={editId !== undefined} autoComplete="off" placeholder="输入字段编码" />
        </Form.Item>
        <Form.Item<FieldType>
          label="字段类型"
          name="fieldType"
          rules={[{ required: true, message: '请选择字段类型' }]}
        >
          <Select options={fieldOpt} placeholder="选择字段类型" />
        </Form.Item>
        <Form.Item noStyle shouldUpdate={(prev, cur) => prev.fieldType !== cur.fieldType}>
          {({ getFieldValue }) => {
            const type = getFieldValue('fieldType')
            if (type === 4 || type === 5) {
              return (
                <Form.List name="options" initialValue={[{}]}>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }, index) => {
                        return (
                          <Form.Item
                            key={key}
                            label={<span style={{ opacity: index > 0 ? 0 : 1 }}>添加选项</span>}
                            colon={index === 0}
                          >
                            <Flex gap="middle">
                              <Form.Item
                                noStyle
                                {...restField}
                                name={[name, 'optionVal']}
                                rules={[{ required: true, message: '请输入选项' }]}
                              >
                                <Input autoComplete="off" placeholder="输入字段值" />
                              </Form.Item>
                              <DeleteOutlined
                                onClick={() => remove(name)}
                                style={{ fontSize: 18, color: 'grey' }}
                              />
                            </Flex>
                          </Form.Item>
                        )
                      })}
                      <Form.Item colon={false} label={<></>}>
                        <Button
                          type="dashed"
                          onClick={() => add()}
                          style={{ width: '100%' }}
                          icon={<PlusCircleOutlined />}
                        >
                          添加字段
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              )
            } else {
              return null
            }
          }}
        </Form.Item>
        <Form.Item<FieldType>
          label="单位"
          name="unit"
          rules={[
            { max: 20, message: '限制20个字符以内' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input autoComplete="off" placeholder="输入字段单位" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default createField
