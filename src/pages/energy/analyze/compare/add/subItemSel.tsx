/*
 * @Author: liuyue
 * @Date: 2024-06-17 15:53:59
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-24 14:35:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Select } from '@/components'
import { useApi } from '@hooks'
import type { FormInstance } from 'antd'
import { Space, TreeSelect } from 'antd'
import { useCallback, useEffect, useState } from 'react'

interface IProps {
  form: FormInstance
  projectId?: number
  energyTypeId?: number
  restField: any
  index: number
  fields: any
  add: any
  remove: any
  name: string
  setSubItemName: any
  modelList: any
  tabKey: string
}
const SubItemSel: React.FC<IProps> = ({
  form,
  projectId,
  energyTypeId,
  restField,
  index,
  fields,
  add,
  remove,
  name,
  setSubItemName,
  modelList,
  tabKey,
}) => {
  const { useEnergyModelApi } = useApi('EnergyQuota')
  const { getModelSubItemTree, subItemTree } = useEnergyModelApi()

  const [subItemSelId, setSubItemSelId] = useState()

  //分项
  const initModelTree = useCallback(
    (modelId: number, type) => {
      if (!modelId) return
      getModelSubItemTree({ modelId }).then((res) => {
        const defultSubItemId = res?.[0]?.value

        setSubItemSelId(defultSubItemId)
        const origin = form.getFieldValue('subItemSel')

        if (type === 'change' || (type === 'initialize' && !origin[index].subItem)) {
          origin[index].subItem = defultSubItemId

          form.setFieldsValue({
            subItemSel: [...origin],
          })

          setSubItemName((p) => {
            p[index] = res?.[0]?.label
            return [...p]
          })
        }
      })
    },
    [form, getModelSubItemTree, index, setSubItemName],
  )

  //模型
  useEffect(() => {
    if (tabKey !== 'subitem') {
      return
    }
    if (modelList?.length === 0) {
      setSubItemSelId(undefined)

      const origin = form.getFieldValue('subItemSel')
      origin[index].subItem = undefined

      form.setFieldsValue({
        subItemSel: [...origin],
      })
      return
    }

    const defultEnergyModelId =
      form.getFieldValue('subItemSel')?.[index]?.model || modelList?.[index]?.value

    initModelTree(defultEnergyModelId, 'initialize')
  }, [form, index, initModelTree, modelList, tabKey])

  return (
    <div style={{ width: '100%' }}>
      <div style={{ width: '100%' }}>
        <div>{'模型' + (index + 1)}</div>
        <div style={{ width: '100%', display: 'flex', marginBottom: '6px' }}>
          <Form.Item
            noStyle
            {...restField}
            name={[name, 'model']}
            label={''}
            rules={[{ required: true, message: '请选择模型' + (index + 1) }]}
          >
            <Select
              options={modelList}
              placeholder="选择模型"
              style={{ maxWidth: '100%' }}
              onChange={(e) => {
                initModelTree(e, 'change')
              }}
            />
          </Form.Item>

          <Space style={{ alignItems: 'center' }}>
            {fields.length > 1 && index > 0 && (
              <span
                className="add-button"
                onClick={() => {
                  setSubItemName((p) => {
                    const arr = p.filter((value, idx) => idx !== index)
                    return [...arr]
                  })

                  remove(name)
                }}
              >
                -
              </span>
            )}
            {index === fields.length - 1 && index < 4 && (
              <span className="add-button" onClick={() => add()}>
                +
              </span>
            )}
          </Space>
        </div>
      </div>

      <div>{'分项' + (index + 1)}</div>
      <Form.Item
        noStyle
        {...restField}
        name={[name, 'subItem']}
        label={''}
        rules={[{ required: true, message: '请选择分项' + (index + 1) }]}
      >
        <TreeSelect
          fieldNames={{ label: 'label', value: 'value' }}
          placeholder="选择分项"
          treeData={modelList?.length !== 0 ? subItemTree : []}
          allowClear={false}
          value={subItemSelId}
          style={{ maxWidth: '100%' }}
          onChange={(e, opt) => {
            setSubItemSelId(e)
            setSubItemName((p) => {
              p[index] = opt[0]
              return [...p]
            })
          }}
        />
      </Form.Item>
    </div>
  )
}
export default SubItemSel
