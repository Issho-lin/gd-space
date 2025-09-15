import dayjs from 'dayjs'
import { useApi } from '@hooks'
import { Regs } from '@/utils/check'
import styles from './edit.module.less'
import { useLocation } from 'react-router-dom'
import { Button, Form, UploadFile } from '@components'
import { EnergyGraph, EnergyCfg } from '@/api/energy'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Cascader, DatePicker, Descriptions, Input, Row, Select, Tag } from 'antd'
import { DefaultValuesContext } from './edit'
import { AreaTreeType } from '@/hooks/useApi/integration/common'

interface SubTypeItem {
  value: string
  label: string
  id: number
  subItemTypeName: string
  subItemTypeCode: string
}
interface IP {
  id?: string
  onUpdata: VoidFunction
}
const EditProperty: React.FC<IP> = ({ id, onUpdata }) => {
  const location = useLocation()
  const { canEdit, setCanEdit } = useContext(DefaultValuesContext)

  const { useCommonApi, useEnergyModelApi } = useApi('EnergyGraph')
  const { property, querySubitemPropertyApi } = useCommonApi()
  const { updateEnergyModelNodeApi } = useEnergyModelApi()

  const { useEnergyItemCfgApi, useEnergyFormCfgApi } = useApi('EnergyCfg')
  const { treeData, queryEnergyTreeDataApi } = useEnergyItemCfgApi()
  const { formFieldCodeMap, list, queryEnergyListApi } = useEnergyFormCfgApi()
  const [subItemTypeId, setSubItemTypeId] = useState<number>()

  const subTypeItems = useMemo(() => {
    if (!property?.subTypeCode) return undefined
    let cache = treeData
    let nameArr: SubTypeItem[] = []
    property?.subTypeCode.split('/').forEach((code: string) => {
      const itemType = cache.find((i) => i.subItemTypeCode === code)
      if (itemType)
        nameArr.push({
          value: itemType?.subItemTypeCode,
          label: itemType?.subItemTypeName,
          id: itemType?.id,
          subItemTypeName: itemType?.subItemTypeName,
          subItemTypeCode: itemType?.subItemTypeCode,
        })
      cache = itemType?.children ?? []
    })
    return nameArr
  }, [treeData, property])

  useEffect(() => {
    if (subTypeItems?.length) {
      setSubItemTypeId(subTypeItems[subTypeItems.length - 1].id)
    } else {
      setSubItemTypeId(undefined)
    }
  }, [subTypeItems])

  const subTypeName = useMemo(() => {
    return subTypeItems?.map((v) => v.subItemTypeName).join('/')
  }, [subTypeItems])

  const onChange = (v, options: EnergyCfg.ResEnergyItem[]) => {
    const target = (options ?? []).pop()
    setSubItemTypeId(target?.id)
  }

  // 获取分项 属性
  const fetchProperty = useCallback(() => {
    if (id !== undefined) querySubitemPropertyApi.run({ subItemId: id })
  }, [id])
  useEffect(() => {
    fetchProperty()
  }, [fetchProperty])
  // 获取分项 类型树
  const fetchSubTypeTree = useCallback(() => {
    if (location.state.projectId !== undefined) {
      queryEnergyTreeDataApi.run({ projectId: location.state.projectId })
    }
  }, [location])
  useEffect(() => {
    fetchSubTypeTree()
  }, [fetchSubTypeTree])
  // 获取 分项字段 映射map
  const fetchList = useCallback(() => {
    if (!subItemTypeId) return
    queryEnergyListApi.run({ subItemTypeId })
  }, [subItemTypeId])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  // 空间位置
  const {
    Common: { useProBuildTreeApi },
  } = useApi('Integration')
  const { fetchProBuildTree, proBuildTree } = useProBuildTreeApi()

  const renderProBuildName = useCallback(
    (keyStr: string) => {
      const keys = keyStr.split('|')
      let buildMap = proBuildTree
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i]
        const buildItem = buildMap.find((t) => t.key === key)
        if (buildItem) {
          keys.splice(i, 1, buildItem.title)
          buildMap = buildItem.children
        }
      }
      return keys.join('/')
    },
    [proBuildTree],
  )
  useEffect(() => {
    if (!location.state.projectId) {
      return
    }
    fetchProBuildTree({
      projectId: location.state.projectId,
      hasFloor: true,
    })
  }, [fetchProBuildTree, location.state.projectId])

  const [propertyForm] = Form.useForm()

  const onEdit = useCallback(() => {
    const initValues = {
      parentName: property?.parentName,
      subItemName: property?.subItemName,
      subTypeCode: (property?.subTypeCode ?? '').split('/'),
    }
    property?.fieldVOList.forEach((item) => {
      const fieldType = formFieldCodeMap.get(item.fieldCode)?.fieldVO.fieldType
      if (fieldType === 5 || fieldType === 6) {
        initValues[item.fieldCode] = item?.fieldValue ? item.fieldValue.split('|') : undefined
      } else if (fieldType === 3) {
        initValues[item.fieldCode] = dayjs(item.fieldValue)
      } else if (fieldType === 2) {
        initValues[item.fieldCode] = { name: item.fieldValue, url: item.fieldValue }
      } else {
        initValues[item.fieldCode] = item.fieldValue
      }
    })
    propertyForm.setFieldsValue(initValues)
    setCanEdit?.(true)
  }, [formFieldCodeMap, propertyForm, property])
  const onCancel = () => {
    setCanEdit?.(false)
    propertyForm.resetFields()
  }

  const onFinish = useCallback(
    (values: any) => {
      if (property?.modelId === undefined) return
      const addModelSubitemFieldRequestList: any[] = []

      const generateName = (
        keys: string[],
        map: AreaTreeType[],
        n: number = 0,
        list: string[] = [],
      ) => {
        if (keys.length > n) {
          const key = keys[n]
          const target = map.find((v) => v.key === key)
          list.push(target?.title ?? '')
          return generateName(keys, target?.children ?? [], n + 1, list)
        } else {
          return list
        }
      }
      formFieldCodeMap.forEach((item) => {
        let fieldValue: any = values[item.fieldVO.fieldCode]
        let fieldValueName: string = ''
        switch (item.fieldVO.fieldType) {
          case 5:
            fieldValue = fieldValue.join('|')
            break
          case 6:
            fieldValueName = generateName(fieldValue, proBuildTree, 0, []).join('/')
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
          addModelSubitemFieldRequestList.push({
            fieldValue: fieldValue,
            fieldCode: item.fieldVO.fieldCode,
            fieldValueName: fieldValueName,
          })
        }
      })
      const params = {
        id: property?.id,
        subItemName: values.subItemName,
        subTypeCode: values.subTypeCode.join('/'),
        parentId: property?.parentId,
        level: property?.level ?? 0,
        modelId: property?.modelId,
        addModelSubitemFieldRequestList: addModelSubitemFieldRequestList,
      }

      updateEnergyModelNodeApi.run(params, () => {
        onCancel()
        fetchProperty()
        onUpdata()
      })
    },
    [property, formFieldCodeMap, onUpdata, fetchProperty],
  )

  useEffect(() => {
    onCancel()
  }, [id])
  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <div className={styles.title}>分项属性</div>
        {canEdit ? (
          <Row>
            <Button type="text" onClick={propertyForm.submit}>
              保存
            </Button>
            <Button type="text" onClick={onCancel}>
              取消
            </Button>
          </Row>
        ) : location.state.isPreview ? null : (
          <Button type="text" onClick={onEdit}>
            编辑
          </Button>
        )}
      </div>

      {canEdit ? (
        <Form
          form={propertyForm}
          onFinish={onFinish}
          layoutMode="vertical"
          layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        >
          <Form.Item name="parentName" label="上级分项">
            <Input disabled autoComplete="off" placeholder="请输入上级分项" />
          </Form.Item>
          <Form.Item
            name="subItemName"
            label="分项名称"
            rules={[
              { required: true, message: '必填项' },
              { pattern: Regs.cnEn_Num, message: '仅限中英文及数字下划线' },
              { max: 20, message: '最长20个字符' },
            ]}
          >
            <Input autoComplete="off" placeholder="请输入上级分项" />
          </Form.Item>
          <Form.Item
            name="subTypeCode"
            label="分项类型"
            rules={[{ required: true, message: '必填项' }]}
          >
            <Cascader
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
          {list
            .filter((v) => v.status === 0)
            .map((item, idx) => {
              const fieldType = item.fieldVO.fieldType
              const required = !item.required
              const name = item.fieldVO.fieldCode
              const label = item.fieldVO.fieldName
              const suffix = item.fieldVO.unit
              if (fieldType === 0) {
                return (
                  <Form.Item
                    key={idx}
                    name={name}
                    label={label}
                    rules={[{ required, message: '必填项' }]}
                  >
                    <Input autoComplete="off" placeholder={`请输入${label}`} suffix={suffix} />
                  </Form.Item>
                )
              }
              if (fieldType === 2) {
                return (
                  <Form.Item
                    key={idx}
                    name={name}
                    label={label}
                    rules={[{ required, message: '必填项' }]}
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
              if (fieldType === 1) {
                return (
                  <Form.Item
                    name={name}
                    key={idx}
                    label={label}
                    rules={[
                      { required, message: '必填项' },
                      { pattern: Regs.number, message: '仅限输入数字' },
                    ]}
                  >
                    <Input autoComplete="off" placeholder={`请输入${label}`} suffix={suffix} />
                  </Form.Item>
                )
              }
              if (fieldType === 3) {
                return (
                  <Form.Item
                    key={idx}
                    name={name}
                    label={label}
                    rules={[{ required, message: '必填项' }]}
                  >
                    <DatePicker showTime={true} style={{ width: '100%' }} />
                  </Form.Item>
                )
              }
              if (fieldType === 4 || fieldType === 5) {
                const mode = item.fieldVO.fieldType === 5 ? 'multiple' : undefined
                return (
                  <Form.Item
                    key={idx}
                    name={name}
                    label={label}
                    rules={[{ required, message: '必填项' }]}
                  >
                    <Select
                      mode={mode}
                      allowClear
                      style={{ width: '100%' }}
                      placeholder={`请选择${label}`}
                    >
                      {item.fieldVO.options?.map((opts, idx) => (
                        <Select.Option value={opts.optionVal} key={idx}>
                          {opts.optionName}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                )
              }
              if (fieldType === 6) {
                return (
                  <Form.Item
                    key={idx}
                    name={name}
                    label={label}
                    rules={[{ required, message: '必填项' }]}
                  >
                    <Cascader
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
            })}
        </Form>
      ) : (
        <Descriptions column={1} colon={true} size="small" layout="horizontal">
          <Descriptions.Item label="上级分项">{property?.parentName ?? '--'}</Descriptions.Item>
          <Descriptions.Item label="分项名称">{property?.subItemName}</Descriptions.Item>
          <Descriptions.Item label="分项类型">{subTypeName ?? '--'}</Descriptions.Item>
          {property?.fieldVOList.map((item) => (
            <Descriptions.Item
              label={formFieldCodeMap.get(item.fieldCode)?.fieldVO.fieldName}
              key={item.id}
            >
              {((item: EnergyGraph.fieldVOList) => {
                const fieldType = formFieldCodeMap.get(item.fieldCode)?.fieldVO.fieldType
                const fieldUnit = formFieldCodeMap.get(item.fieldCode)?.fieldVO.unit
                const isTextInput = fieldType === undefined ? false : [0, 1].includes(fieldType)
                const isSelectBox = fieldType === undefined ? false : [4, 5].includes(fieldType)
                if (isSelectBox) {
                  const values = item.fieldValue.split('|')
                  return values.map((v, i) => <Tag key={i}>{v}</Tag>)
                } else if (fieldType === 2) {
                  return (
                    <a href={item.fieldValueUrl} download target="_blank">
                      下载
                    </a>
                  )
                } else if (fieldType === 6) {
                  return renderProBuildName(item.fieldValue)
                } else {
                  return [item.fieldValue, '   ', isTextInput ? fieldUnit : null]
                }
              })(item)}
            </Descriptions.Item>
          ))}
        </Descriptions>
      )}
    </div>
  )
}
export default EditProperty
