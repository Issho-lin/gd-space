import { Form, Modal, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect, useMemo } from 'react'
import { AssetTagOptions, AssetPropertyOptions } from './const'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  addLevel: string
  level: number
  id?: number
  onFinish?: (values: any) => void
  parentAssetTag?: number
  hasChildren?: boolean
  confirmLoading?: boolean
}

const AddClassify: React.FC<IP> = ({
  visible,
  onCancel,
  form,
  addLevel,
  id,
  onFinish,
  level,
  parentAssetTag,
  hasChildren,
  confirmLoading
}) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = (values: any) => {
    const assetTagName = AssetTagOptions.find((item) => item.value === values.assetTag)?.label
    const assetPropertyName = AssetPropertyOptions.find(
      (item) => item.value === values.assetProperty,
    )?.label
    onFinish?.({
      ...values,
      id,
      addLevel,
      assetTagName,
      assetPropertyName,
    })
  }

  const AssetTagOpt = useMemo(() => {
    console.log(level)
    // 第一级只能是系统、其他
    if (level === 1) {
      return AssetTagOptions.filter((item) => item.value !== 2)
    }
    // 系统的下一级可以：其他、品类
    if (parentAssetTag === 1) {
      return AssetTagOptions.filter((item) => item.value !== 1)
    }
    // 其他的 下一级可以：系统、其他、品类
    return AssetTagOptions
  }, [level, parentAssetTag])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={`${!!id ? '编辑' : '新增'}${addLevel === 'sibling' ? '同级' : '下级'}`}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
      >
        {addLevel === 'children' && (
          <Form.Item label="上级分类" name="parentName">
            <Input disabled />
          </Form.Item>
        )}
        <Form.Item label="分类名称" name="label" rules={[{ required: true }]}>
          <Input placeholder="请输入分类名称" maxLength={50} />
        </Form.Item>
        <Form.Item label="分类属性" name="assetTag" rules={[{ required: true }]}>
          <Select
            options={AssetTagOpt}
            placeholder="请选择分类属性"
            disabled={!!id && hasChildren}
          />
        </Form.Item>
        {!!id && (
          <Form.Item label="分类编码" name="code" rules={[{ required: true }]}>
            <Input placeholder="请输入分类编码" disabled />
          </Form.Item>
        )}
        <Form.Item label="资产属性" name="assetProperty">
          <Select options={AssetPropertyOptions} placeholder="请选择资产属性" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddClassify
