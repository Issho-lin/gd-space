/*
 * @Author: liuyue
 * @Date: 2024-06-05 17:30:18
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-18 10:06:34
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstance } from 'antd'
import { Modal, Form, Select } from '@/components'
import { Input, InputNumber } from 'antd'
import type { FormProps } from 'antd'
import { useContext, useEffect, useMemo, useState } from 'react'
import { DefaultValuesContext } from '..'
interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: FieldType) => void
  confirmLoading?: boolean
  id?: number
}

export type FieldType = {
  energyTypeId?: number
  remark?: string
  carbonEmissionConversionCoefficient?: number
  standardCoalConversionCoefficient?: number
  id?: number
  measureType?: number
}

const AddEnergyConver: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  id,
}) => {
  const { energyList } = useContext(DefaultValuesContext)
  const energyOptions = useMemo(() => {
    return energyList?.map((v) => {
      return {
        label: v.typeName,
        value: v.id,
        measureType: v.measureType,
      }
    })
  }, [energyList])

  const [energyType, setEnergyType] = useState()

  const measureType = useMemo(() => {
    return energyOptions?.find((v) => v.value === energyType)?.measureType
  }, [energyOptions, energyType])

  const energyName = useMemo(() => {
    return energyOptions?.find((v) => v.value === energyType)?.label
  }, [energyOptions, energyType])

  const handleFinish: FormProps<FieldType>['onFinish'] = (values) => {
    onFinish?.({ ...values, id, measureType })
  }

  useEffect(() => {
    if (visible && !!id) {
      setEnergyType(form?.getFieldValue('energyTypeId'))
    }
  }, [form, id, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={!!id ? '编辑' : '新增'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
      >
        <Form.Item<FieldType>
          label="能源类型"
          name="energyTypeId"
          rules={[{ required: true, message: '请选择度量类型' }]}
        >
          <Select
            options={energyOptions}
            placeholder="选择度量类型"
            value={energyType}
            disabled={!!id}
            onChange={(v) => {
              setEnergyType(v)
              form.resetFields([
                'standardCoalConversionCoefficient',
                'carbonEmissionConversionCoefficient',
              ])
            }}
          />
        </Form.Item>

        {energyName !== '标煤' && (
          <Form.Item<FieldType>
            label="标煤换算系数"
            name="standardCoalConversionCoefficient"
            rules={[{ required: true, message: '请输入标煤换算系数' }]}
          >
            <InputNumber autoComplete="off" placeholder="输入系数" style={{ width: '100%' }} />
          </Form.Item>
        )}

        {energyName !== '碳排放' && (
          <Form.Item<FieldType>
            label="碳排放换算系数"
            name="carbonEmissionConversionCoefficient"
            rules={[{ required: true, message: '请输入碳排放换算系数' }]}
          >
            <InputNumber autoComplete="off" placeholder="请输入系数" style={{ width: '100%' }} />
          </Form.Item>
        )}

        <Form.Item<FieldType> label="备注" name="remark">
          <Input.TextArea rows={6} placeholder="请输入备注" style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddEnergyConver
