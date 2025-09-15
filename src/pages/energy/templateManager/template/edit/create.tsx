import { Form, Modal, UploadFile } from '@components'
import dayjs from 'dayjs'

import { EnergyCfg } from '@/api/energy'
import { chunk } from 'lodash-es'

import { Cascader, Col, DatePicker, FormInstance, Input, Row, Select } from 'antd'
import { Regs } from '@/utils/check'
import { useApi } from '@hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
interface IP {
  visible: boolean
  onCancel: () => void
  form: FormInstance
  onFinish: (values: any) => void
  addChild: boolean
  getContainer: () => HTMLElement
}
interface FieldProps {
  fieldCode: string
  fieldName: string
  fieldType: number
  required: boolean
  unit: string
  id: number
  options?: { optionVal: string; optionName: string }[]
}
interface formFieldMapsType {
  fieldType: number
  fieldValue: string
  fieldCode: string
  required: number
}
const CreateForm: React.FC<IP> = ({
  visible,
  form,
  onCancel,
  addChild,
  onFinish,
  getContainer,
}) => {
  const location = useLocation()

  const { useEnergyItemCfgApi, useEnergyFormCfgApi } = useApi('EnergyCfg')
  const { treeData, queryEnergyTreeDataApi } = useEnergyItemCfgApi()
  const { list, setList, queryEnergyListApi } = useEnergyFormCfgApi()

  const fetchTree = useCallback(() => {
    if (!location.state.projectId) return
    queryEnergyTreeDataApi.run({ projectId: location.state.projectId })
  }, [queryEnergyTreeDataApi.run, location])
  useEffect(() => {
    fetchTree()
  }, [fetchTree])

  const [typeId, setTypeId] = useState<number>()
  const onChange = (v, options: EnergyCfg.ResEnergyItem[]) => {
    const target = (options ?? []).pop()
    setTypeId(target?.id)
  }

  const fetchField = useCallback(() => {
    if (typeId === undefined) return
    queryEnergyListApi.run({ subItemTypeId: typeId })
  }, [queryEnergyListApi.run, typeId])

  const formFieldMaps = useMemo<Map<string, formFieldMapsType>>(() => {
    const map = new Map()
    list
      .filter((v) => v.status === 0)
      .forEach((i) => {
        map.set(i.fieldVO.fieldCode, {
          fieldType: i.fieldVO.fieldType,
          fieldValue: undefined,
          fieldCode: i.fieldVO.fieldCode,
          required: i.required,
        })
      })
    return map
  }, [list])

  const formFieldItems = useMemo<{ index: number; list: FieldProps[] }[]>(() => {
    return chunk(
      list.filter((item) => !item.status),
      2,
    ).map((item: EnergyCfg.ResEnergyFormList[], idx: number) => ({
      index: idx,
      list: item.map((v) => ({
        required: !v.required,
        fieldCode: v.fieldVO.fieldCode,
        fieldName: v.fieldVO.fieldName,
        fieldType: v.fieldVO.fieldType,
        unit: v.fieldVO.unit,
        id: v.id,
        options: v.fieldVO.options ?? [],
      })),
    }))
  }, [list])

  useEffect(() => {
    fetchField()
  }, [fetchField])

  useEffect(() => {
    setTypeId(undefined)
    setList([])
  }, [visible])

  // 空间位置
  const {
    Common: { useProBuildTreeApi },
  } = useApi('Integration')
  const { fetchProBuildTree, proBuildTree } = useProBuildTreeApi()
  useEffect(() => {
    if (!location.state.projectId) {
      return
    }
    fetchProBuildTree({
      projectId: location.state.projectId,
      hasFloor: true,
    })
  }, [fetchProBuildTree, location.state.projectId])

  const beforsubmit = useCallback(
    (values: any) => {
      const addTemplateSubitemFieldList: any[] = []
      formFieldMaps.forEach((item) => {
        let fieldValue: any = values[item.fieldCode]
        switch (item.fieldType) {
          case 5:
          case 6:
            fieldValue = fieldValue.join('|')
            break
          case 3:
            fieldValue = dayjs(fieldValue).format('YYYY-MM-DD HH:mm:ss')
            break
          case 2:
            fieldValue = fieldValue?.url
            break
          default:
            break
        }
        if (fieldValue !== undefined) {
          addTemplateSubitemFieldList.push({ fieldValue: fieldValue, fieldCode: item.fieldCode })
        }
      })
      onFinish?.({ addTemplateSubitemFieldList, ...values })
    },
    [formFieldMaps],
  )
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={addChild ? '新增子级分项' : '新增同级分项'}
      onOk={() => form.submit()}
      width={800}
      getContainer={getContainer}
    >
      <Form
        form={form}
        onFinish={beforsubmit}
        layoutMode="vertical"
        layout={{ labelCol: { span: 10 }, wrapperCol: { span: 24 } }}
      >
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item name="parentName" label="上级分项">
              <Input disabled />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              name="subItemName"
              label="分项名称"
              rules={[
                { required: true, message: '必填项' },
                { pattern: Regs.cnEn_Num, message: '仅限中英文及数字下划线' },
                { max: 20, message: '最长20个字符' },
              ]}
            >
              <Input autoComplete="off" placeholder="请输入分项名称" />
            </Form.Item>
          </Col>
        </Row>
        <Row justify="space-between">
          <Col span={24}>
            <Form.Item
              name="subTypeCode"
              label="分项类型"
              rules={[{ required: true, message: '必填项' }]}
            >
              <Cascader
                getPopupContainer={getContainer}
                fieldNames={{ value: 'subItemTypeCode', label: 'subItemTypeName' }}
                options={treeData}
                placeholder="请选择分项类型"
                expandTrigger="hover"
                maxTagCount="responsive"
                changeOnSelect
                onChange={onChange}
                showCheckedStrategy={Cascader.SHOW_PARENT}
              />
            </Form.Item>
          </Col>
        </Row>
        {formFieldItems.map((item) => (
          <Row justify="space-between" key={item.index}>
            {item.list.map((item) => (
              <Col span={11}>
                {(() => {
                  if (item.fieldType === 3) {
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[{ required: item.required, message: '必填项' }]}
                      >
                        <DatePicker
                          getPopupContainer={getContainer}
                          showTime={true}
                          style={{ width: '100%' }}
                        />
                      </Form.Item>
                    )
                  }
                  if (item.fieldType === 5 || item.fieldType === 4) {
                    const mode = item.fieldType === 5 ? 'multiple' : undefined
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[{ required: item.required, message: '必填项' }]}
                      >
                        <Select
                          mode={mode}
                          allowClear
                          style={{ width: '100%' }}
                          placeholder={`请选择${item.fieldName}`}
                          getPopupContainer={getContainer}
                        >
                          {item.options?.map((opts, idx) => (
                            <Select.Option value={opts.optionVal} key={idx}>
                              {opts.optionName}
                            </Select.Option>
                          ))}
                        </Select>
                      </Form.Item>
                    )
                  }
                  if (item.fieldType === 1) {
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[
                          { required: item.required, message: '必填项' },
                          { pattern: Regs.number, message: '仅限输入数字' },
                        ]}
                      >
                        <Input
                          autoComplete="off"
                          placeholder={`请输入${item.fieldName}`}
                          suffix={item.unit}
                          maxLength={10}
                        />
                      </Form.Item>
                    )
                  }
                  if (item.fieldType === 0) {
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[{ required: item.required, message: '必填项' }]}
                      >
                        <Input
                          autoComplete="off"
                          placeholder={`请输入${item.fieldName}`}
                          suffix={item.unit}
                          maxLength={10}
                        />
                      </Form.Item>
                    )
                  }
                  if (item.fieldType === 2) {
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[{ required: item.required, message: '必填项' }]}
                      >
                        <UploadFile
                          maxCount={1}
                          uploadUrl={'/platform/energy/template/upload'}
                          withName={true}
                          mintype={['jpg', 'png', 'pdf', 'doc', 'docx']}
                        />
                      </Form.Item>
                    )
                  }
                  if (item.fieldType === 6) {
                    return (
                      <Form.Item
                        name={item.fieldCode}
                        label={item.fieldName}
                        rules={[{ required: item.required, message: '必填项' }]}
                      >
                        <Cascader
                          getPopupContainer={getContainer}
                          fieldNames={{ label: 'title', value: 'key' }}
                          showCheckedStrategy={Cascader.SHOW_PARENT}
                          options={proBuildTree}
                          placeholder="请选择"
                          expandTrigger="hover"
                          maxTagCount="responsive"
                          changeOnSelect
                        />
                      </Form.Item>
                    )
                  }
                })()}
              </Col>
            ))}
          </Row>
        ))}
      </Form>
    </Modal>
  )
}
export default CreateForm
