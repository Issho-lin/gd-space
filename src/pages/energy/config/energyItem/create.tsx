import type { FormInstance } from 'antd'
import { Modal, Form, Select } from '@/components'
import { Input } from 'antd'
import { useContext, useMemo } from 'react'
import { DefaultValuesContext } from '../index'
import { ModelTitle } from './index'
import { Regs } from '@/utils/check'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: FieldType) => void
  confirmLoading?: boolean
  itemLevel?: number
  modelTitle?: ModelTitle
}

export type FieldType = {
  typeConfigId: number
  subItemTypeName: string
  subItemTypeCode: string
  subItemLevel: number
  parentName?: string
}
const createEnergyItem: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  itemLevel,
  modelTitle,
}) => {
  const { energyList } = useContext(DefaultValuesContext)
  const energyOptions = useMemo(() => {
    return energyList?.map((v) => {
      return {
        label: v.typeName,
        value: v.id,
      }
    })
  }, [energyList])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={modelTitle}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={onFinish}
      >
        <Form.Item<FieldType>
          label="能源类型"
          name="typeConfigId"
          rules={[{ required: true, message: '请选择能源类型' }]}
        >
          <Select
            disabled={itemLevel !== 1 || modelTitle === ModelTitle.EDIT}
            options={energyOptions}
            placeholder="请选择"
          />
        </Form.Item>

        {itemLevel !== 1 && (
          <Form.Item<FieldType> label="上级分项名称" name="parentName">
            <Input disabled autoComplete="off" />
          </Form.Item>
        )}
        <Form.Item<FieldType>
          label="分项类型名称"
          name="subItemTypeName"
          rules={[
            { required: true, message: '请输入分项名称' },
            { max: 20, message: '限制20个字符以内' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input autoComplete="off" placeholder="输入分项名称" />
        </Form.Item>
        <Form.Item<FieldType>
          label="分项类型编码"
          name="subItemTypeCode"
          rules={[
            { required: true, message: '请输入分项编码' },
            { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          <Input
            disabled={modelTitle === ModelTitle.EDIT}
            autoComplete="off"
            placeholder="输入分项编码"
          />
        </Form.Item>
        {modelTitle === ModelTitle.EDIT && (
          <Form.Item<FieldType> label="分项等级" name="subItemLevel">
            <Input disabled autoComplete="off" />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
export default createEnergyItem
