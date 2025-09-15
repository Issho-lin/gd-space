import { Form, Modal } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Input, Select, TreeSelect, Radio } from 'antd'
import { useEffect } from 'react'
interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  id?: number
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const AddMateriel: React.FC<IP> = ({ visible, onCancel, form, id, onFinish, confirmLoading }) => {
  const {
    StashMateriel: { useMaterialApi },
  } = useApi('Facility')
  const { unitOptions, fetchUnitOptions } = useMaterialApi()

  useEffect(() => {
    fetchUnitOptions()
  }, [fetchUnitOptions])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = (values: any) => {
    onFinish?.({
      ...values,
      id,
    })
  }

  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()

  useEffect(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={`${!!id ? '编辑' : '新增'}`}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
      >
        <Form.Item
          name="materialClassification"
          label="物料分类"
          rules={[{ required: true, message: '请选择物料分类' }]}
        >
          <TreeSelect
            showSearch
            style={{ width: '100%' }}
            placeholder="请选择物料分类"
            dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
            allowClear
            treeDefaultExpandAll
            treeData={stashClassifyTree as any[]}
            fieldNames={{ label: 'classificationName', value: 'id' }}
          />
        </Form.Item>

        <Form.Item label="物料名称" name="materialName" rules={[{ required: true }]}>
          <Input placeholder="请输入分类名称" maxLength={50} showCount />
        </Form.Item>

        <Form.Item label="规格" name="materialSpecs" rules={[{ required: false }]}>
          <Input placeholder="请输入规格" maxLength={20} />
        </Form.Item>

        <Form.Item
          name="unitOfMeas"
          label="计量单位"
          rules={[{ required: true, message: '请选择计量单位' }]}
        >
          <Select placeholder="请选择计量单位" options={unitOptions} />
        </Form.Item>

        <Form.Item label="品牌" name="brand" rules={[{ required: false }]}>
          <Input placeholder="请输入品牌" maxLength={20} showCount />
        </Form.Item>

        <Form.Item
          name="isConsumables"
          label="易耗品"
          rules={[{ required: true, message: '请选择易耗品' }]}
        >
          <Select
            placeholder="请选择易耗品"
            options={[
              {
                label: '是',
                value: 1,
              },
              {
                label: '否',
                value: 0,
              },
            ]}
            disabled={!!id}
          />
        </Form.Item>

        <Form.Item label="更换周期" name="replaceCycle" rules={[{ required: false }]}>
          <Input placeholder="请输入天数" maxLength={20} />
        </Form.Item>
        <Form.Item
          label="是否备品备件"
          name="isSpareParts"
          rules={[{ required: true }]}
          initialValue={0}
        >
          <Radio.Group defaultValue={0}>
            <Radio value={1}>是</Radio>
            <Radio value={0}>否</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddMateriel
