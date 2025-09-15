import type { FormInstance } from 'antd'
import { Modal, Form, Icon } from '@/components'
import { Select } from 'antd'
import type { FormProps } from 'antd'
import styles from './add.module.less'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@hooks'
import SubItemSel from './subItemSel'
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
  time?: string
  projectId?: number
  subItemIdOne: number
  subItemIdTwo?: number
  subItemIdThree?: number
  subItemIdFour?: number
  subItemIdFive?: number

  subItemNameOne: string
  subItemNameTwo?: string
  subItemNameThree?: string
  subItemNameFour?: string
  subItemNameFive?: string
}

const AddSubItemModel: React.FC<IProps> = ({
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
  const [subItemName, setSubItemName] = useState([])

  const { useEnergyModelApi } = useApi('EnergyQuota')
  const { getModelList, modelList, getModelSubItemTree } = useEnergyModelApi()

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

    form.resetFields(['subItemSel'])
  }, [energyType, form, getModelList, getModelSubItemTree, projectId])

  useEffect(() => {
    setEnergyType(energyOptions?.[0]?.value)
    form.setFieldsValue({ energyTypeId: energyOptions?.[0]?.value })
  }, [energyOptions, form])

  //初始值
  useEffect(() => {
    if (
      tabKey !== 'subitem' ||
      form.getFieldValue('subItemSel')?.length === 0 ||
      !form.getFieldValue('subItemSel')?.[0]?.model
    ) {
      const subItemVal = [{ model: modelList?.[0]?.value }, { model: modelList?.[1]?.value }]
      form.setFieldsValue({ subItemSel: subItemVal })
    }
  }, [form, modelList, onFinish, projectId, tabKey])

  useEffect(() => {
    if (tabKey !== 'subitem') return
    setTimeout(() => {
      form.submit()
    }, 600)
  }, [form, tabKey])

  useEffect(() => {
    if (tabKey !== 'subitem') return
    setTimeout(() => {
      const subItemVal = form.getFieldValue('subItemSel')

      if (!subItemVal?.[0]?.model) {
        onFinish?.({
          subItemIdOne: undefined,
          subItemNameOne: undefined,
        })
      } else {
        form.submit()
      }
    }, 1000)
  }, [form, onFinish, tabKey, projectId])

  const handleFinish: FormProps<any>['onFinish'] = (v) => {
    console.log(subItemName, 'subItemName')

    onFinish?.({
      subItemIdOne: v?.subItemSel?.[0]?.subItem,
      subItemIdTwo: v?.subItemSel?.[1]?.subItem,
      subItemIdThree: v?.subItemSel?.[2]?.subItem,
      subItemIdFour: v?.subItemSel?.[3]?.subItem,
      subItemIdFive: v?.subItemSel?.[4]?.subItem,

      subItemNameOne: subItemName?.[0],
      subItemNameTwo: subItemName?.[1],
      subItemNameThree: subItemName?.[2],
      subItemNameFour: subItemName?.[3],
      subItemNameFive: subItemName?.[4],
    })
  }

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={600}
      title={'添加分项'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <div className={styles.compareForm}>
        <div className={styles.tip}>
          <Icon name="alarm" size={16} color={'#4f7aff'} />
          分项不能重复，最多增加5个分项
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
          <Form.List name="subItemSel" initialValue={[{}]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => {
                  return (
                    <Form.Item<FieldType>
                      key={key}
                      label={''}
                      name={'subItem' + (index + 1)}
                      colon={index === 0}
                    >
                      <SubItemSel
                        form={form}
                        projectId={projectId}
                        energyTypeId={energyType}
                        restField={restField}
                        index={index}
                        fields={fields}
                        add={add}
                        remove={remove}
                        name={name}
                        setSubItemName={setSubItemName}
                        modelList={modelList}
                        tabKey={tabKey}
                      />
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
export default AddSubItemModel
