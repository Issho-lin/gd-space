import type { FormInstance } from 'antd'
import { Modal, Form, Icon } from '@/components'
import { Select, Space } from 'antd'
import type { FormProps } from 'antd'
import { useEffect, useState } from 'react'
import styles from './add.module.less'
import { useApi } from '@hooks'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: FieldType) => void
  confirmLoading?: boolean
  id?: number
  energyOptions: any[]
  projectId?: number
  tabKey?: string
}

export type FieldType = {
  energyTypeId?: number
  model?: string
  projectId?: number

  modelIdOne: number
  modelIdTwo?: number
  modelIdThree?: number
  modelIdFour?: number
  modelIdFive?: number
}

const AddModel: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  energyOptions,
  projectId,
  tabKey,
}) => {
  const [energyType, setEnergyType] = useState()

  const { useEnergyModelApi } = useApi('EnergyQuota')
  const { getModelList, modelList } = useEnergyModelApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (visible) {
      setEnergyType(form.getFieldValue('energyTypeId'))
      getModelList({ projectId, energyTypeId: form.getFieldValue('energyTypeId'), modelStatus: 1 })
    }
  }, [form, getModelList, projectId, visible])

  //模型
  useEffect(() => {
    if (!projectId || !energyType) {
      return
    }
    getModelList({ projectId, energyTypeId: energyType, modelStatus: 1 })

    form.resetFields(['model'])
  }, [energyType, form, getModelList, projectId])

  const handleFinish: FormProps<any>['onFinish'] = (v) => {
    onFinish?.({
      modelIdOne: v?.model?.[0]?.period,
      modelIdTwo: v?.model?.[1]?.period,
      modelIdThree: v?.model?.[2]?.period,
      modelIdFour: v?.model?.[3]?.period,
      modelIdFive: v?.model?.[4]?.period,
    })
  }

  //初始值
  useEffect(() => {
    setEnergyType(energyOptions?.[0]?.value)
    form.setFieldsValue({ energyTypeId: energyOptions?.[0]?.value })
  }, [energyOptions, form])

  useEffect(() => {
    if (
      tabKey !== 'model' ||
      form.getFieldValue('model')?.length === 0 ||
      !form.getFieldValue('model')?.[0]?.period
    ) {
      const modelVal = [{ period: modelList?.[0]?.value }, { period: modelList?.[1]?.value }]
      form.setFieldsValue({ model: modelVal })
    }
  }, [form, modelList, onFinish, projectId, tabKey])

  useEffect(() => {
    if (tabKey !== 'model') return
    setTimeout(() => {
      form.submit()
    }, 600)
  }, [form, tabKey])

  useEffect(() => {
    if (tabKey !== 'model') return
    setTimeout(() => {
      const modelVal = form.getFieldValue('model')

      if (!modelVal?.[0]?.period || !modelVal?.[1]?.period) {
        onFinish?.({
          // @ts-ignore
          modelIdOne: undefined,
          modelIdTwo: undefined,
        })
      } else {
        form.submit()
      }
    }, 1000)
  }, [form, onFinish, tabKey, projectId])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={600}
      title={'添加模型'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <div className={styles.compareForm}>
        <div className={styles.tip}>
          <Icon name="alarm" size={16} color={'#4f7aff'} />
          模型不能重复，最多增加5个模型
        </div>
        <Form
          form={form}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 24 } }}
          onFinish={handleFinish}
          layoutMode="vertical"
        >
          <Form.Item<FieldType>
            label="能源类型"
            name="energyTypeId"
            rules={[{ required: true, message: '请选择能源类型' }]}
          >
            <Select
              options={energyOptions}
              placeholder="选择能源类型"
              value={energyType}
              onChange={(v) => {
                setEnergyType(v)
              }}
            />
          </Form.Item>
          <Form.List name="model" initialValue={[{}]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => {
                  return (
                    <Form.Item<FieldType>
                      key={key}
                      label={'模型' + (index + 1)}
                      className={fields.length === index + 1 ? 'statisticalTimePeriod-last' : ''}
                      colon={index === 0}
                      rules={[{ required: true, message: '请选择模型' }]}
                    >
                      <Form.Item
                        noStyle
                        {...restField}
                        name={[name, 'period']}
                        rules={[{ required: true, message: '请选择模型' }]}
                      >
                        <Select options={modelList} placeholder="选择模型" />
                      </Form.Item>

                      <Space style={{ alignItems: 'center' }}>
                        {fields.length > 1 && index > 0 && (
                          <span className="add-button" onClick={() => remove(name)}>
                            -
                          </span>
                        )}
                        {index === fields.length - 1 && index < 4 && (
                          <span className="add-button" onClick={() => add()}>
                            +
                          </span>
                        )}
                      </Space>
                    </Form.Item>
                  )
                })}
              </>
            )}
          </Form.List>
        </Form>
      </div>
    </Modal>
  )
}
export default AddModel
