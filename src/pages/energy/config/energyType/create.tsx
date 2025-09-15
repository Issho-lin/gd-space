import type { FormInstance } from 'antd'
import { Modal, Form, Select, ColorPicker } from '@/components'
import { Input } from 'antd'
import type { FormProps } from 'antd'
import { Regs } from '@/utils/check'
import { MetricOpt } from '@/constans/enery'
import styles from './create.module.less'
import { useApi } from '@hooks'
import { useEffect, useState } from 'react'
interface IProps {
  visible: boolean
  form: FormInstance
  editId?: number
  onCancel?: () => void
  confirmLoading?: boolean
  onFinish?: (values: FieldType) => void
}

export type FieldType = {
  typeName: string
  typeCode: string
  measureType: number
  modelColor: string
  basicUnitKwh: string
  basicUnitMwh?: string
  basicUnitGwh?: string
  sort?: number
}
const AddEnergyType: React.FC<IProps> = ({
  visible,
  form,
  editId,
  confirmLoading,
  onFinish,
  onCancel,
}) => {
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants } = useFetchConstantsApi()

  const [energyTypeOp, setEnergyTypeOp] = useState<OptionsType[]>([])

  useEffect(() => {
    ;(async () => {
      const res = await fetchConstants({ constantsType: 'energy.type' })
      setEnergyTypeOp([
        ...res.map((item) => ({
          value: item.code,
          label: item.name,
        })),
      ])
    })()
  }, [fetchConstants])

  const handleFinish: FormProps<FieldType>['onFinish'] = (values) => {
    onFinish?.({
      ...values,
      typeName: energyTypeOp?.filter((item) => item.value === values.typeCode)?.[0]?.label,
    })
  }
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={editId ? '编辑' : '新增'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
        className={styles.colorBox}
      >
        <Form.Item<FieldType>
          label="能源类型"
          name="typeCode"
          rules={[
            // { max: 20, message: '限制20个字符以内' },
            { required: true, message: '请选择能源类型' },
            // { pattern: Regs.cnEn_Num, message: '限制中英文、数字、下划线以内' },
          ]}
        >
          {/* <Input autoComplete="off" placeholder="名称不能重复" /> */}
          <Select options={energyTypeOp} placeholder="选择能源类型" />
        </Form.Item>
        <Form.Item<FieldType>
          label="度量类型"
          name="measureType"
          rules={[{ required: true, message: '请选择度量类型' }]}
        >
          <Select disabled={!!editId} options={MetricOpt} placeholder="选择度量类型" />
        </Form.Item>
        <Form.Item<FieldType>
          label="模型颜色"
          name="modelColor"
          initialValue="#FF0000"
          rules={[{ required: true, message: '请选择模型颜色' }]}
        >
          <ColorPicker />
        </Form.Item>
        <Form.Item<FieldType>
          label="基本单位"
          name="basicUnitKwh"
          tooltip="能源计量单位"
          rules={[
            { required: true, message: '请输入基本单位' },
            { max: 30, message: '限制30个字符以内' },
          ]}
        >
          <Input autoComplete="off" placeholder="请输入基本单位" />
        </Form.Item>
        <Form.Item<FieldType>
          label="基本单位/1000"
          name="basicUnitMwh"
          rules={[{ max: 30, message: '限制30个字符以内' }]}
        >
          <Input autoComplete="off" placeholder="请输入基本单位/1000" />
        </Form.Item>
        <Form.Item<FieldType>
          label="基本单位/100000"
          name="basicUnitGwh"
          rules={[{ max: 30, message: '限制30个字符以内' }]}
        >
          <Input autoComplete="off" placeholder="请输入基本单位/100000" />
        </Form.Item>
        <Form.Item<FieldType>
          label="排序"
          name="sort"
          rules={[{ pattern: Regs.number, message: '限制数字以内' }]}
        >
          <Input autoComplete="off" placeholder="请输入排序" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddEnergyType
