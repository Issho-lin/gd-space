import React, { useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'
import styles from './edit.module.less'
import { EnergyGraph } from '@/api/energy'
import { Row, Descriptions, Tag } from 'antd'
import { Button, Form } from '@components'
import { useApi } from '@hooks'
import { useLocation } from 'react-router-dom'
import { AreaTreeType } from '@/hooks/useApi/integration/common'

import EditProperty from './edit-property'
import dayjs from 'dayjs'

type subItemType = {
  value: string
  label: string
  id: number
  subItemTypeName: string
  subItemTypeCode: string
}
interface IP {
  subitemId?: string
  onUpdata: VoidFunction
  treeList: EnergyGraph.ResEnergyGraphTreeData[]
}
export interface EditRef {
  subItem?: boolean
}
const editForm: React.ForwardRefRenderFunction<EditRef, IP> = (
  { subitemId, onUpdata, treeList },
  ref,
) => {
  const location = useLocation()

  const treeListMap = useMemo(() => {
    const map: Map<string, EnergyGraph.ResEnergyGraphTreeData> = new Map()
    treeList.forEach((t) => map.set(t.id, t))
    return map
  }, [treeList])

  const selfData = useMemo(() => {
    if (subitemId === undefined) return undefined
    return treeListMap.get(subitemId)
  }, [subitemId, treeListMap])
  const parentData = useMemo(() => {
    if (selfData === undefined || selfData.parentId === undefined) return undefined
    return treeListMap.get(selfData.parentId)
  }, [selfData, treeListMap])

  const { useEnergyFormCfgApi, useEnergyItemCfgApi } = useApi('EnergyCfg')
  const { treeData, queryEnergyTreeDataApi } = useEnergyItemCfgApi()

  useEffect(() => {
    if (location.state.projectId === undefined) return
    queryEnergyTreeDataApi.run({ projectId: location.state.projectId })
  }, [location, queryEnergyTreeDataApi.run])

  const subTypeItems = useMemo(() => {
    if (!selfData?.subTypeCode) return undefined
    let cache = treeData
    let nameArr: subItemType[] = []
    selfData?.subTypeCode.split('/').forEach((code: string) => {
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
  }, [treeData, selfData])

  const subTypeName = useMemo(() => {
    return subTypeItems?.map((v) => v.subItemTypeName).join('/')
  }, [subTypeItems])

  const { formFieldCodeMap, queryEnergyListApi } = useEnergyFormCfgApi()

  const [subItemTypeId, setSubItemTypeId] = useState<number>()

  const fetchList = useCallback(() => {
    if (!subItemTypeId) return
    queryEnergyListApi.run({ subItemTypeId })
  }, [queryEnergyListApi.run, subItemTypeId])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (subTypeItems?.length) {
      setSubItemTypeId(subTypeItems[subTypeItems.length - 1].id)
    } else {
      setSubItemTypeId(undefined)
    }
  }, [subTypeItems])

  const { useEnergyGraphApi } = useApi('EnergyGraph')
  const { editGraphTreeDataNodeApi } = useEnergyGraphApi()
  const [subForm] = Form.useForm()
  const [subItem, setSubItem] = useState(false)
  const onEditSub = useCallback(() => {
    const initValues = {
      parentName: parentData?.subItemName,
      subItemName: selfData?.subItemName,
      subTypeCode: (selfData?.subTypeCode ?? '').split('/'),
    }

    selfData?.fieldVOList.forEach((item) => {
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
    subForm.setFieldsValue(initValues)
    setSubItem(true)
  }, [selfData, formFieldCodeMap, parentData])
  const onCancelSub = () => {
    setSubItem(false)
    subForm.resetFields()
  }
  const onSubmitSub = useCallback(
    (values: any) => {
      if (selfData?.templateId === undefined) return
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
        id: selfData?.id,
        subItemName: values.subItemName,
        subTypeCode: values.subTypeCode.join('/'),
        parentId: selfData?.parentId,
        level: selfData?.level ?? 0,
        templateId: selfData?.templateId,
        addTemplateSubitemFieldList: addModelSubitemFieldRequestList,
      }

      editGraphTreeDataNodeApi.run(params, () => {
        onCancelSub()
        onUpdata()
      })
    },
    [selfData, formFieldCodeMap, onUpdata],
  )

  useEffect(() => {
    setSubItem(false)
  }, [subitemId])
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

  useImperativeHandle(ref, () => ({
    subItem,
  }))
  return (
    <div className={styles.container} id="edit-model">
      <div className={styles.box}>
        <div className={styles.header}>
          <div className={styles.title}>分项属性</div>
          {subItem ? (
            <Row>
              <Button type="text" onClick={() => subForm.submit()}>
                保存
              </Button>
              <Button type="text" onClick={onCancelSub}>
                取消
              </Button>
            </Row>
          ) : location.state.isPreview ? null : (
            <Button type="text" onClick={onEditSub}>
              编辑
            </Button>
          )}
        </div>

        {subItem ? (
          <EditProperty
            form={subForm}
            treeData={treeData}
            onSubmit={onSubmitSub}
            initTypeid={subItemTypeId}
            onChangeTypeId={(id) => setSubItemTypeId(id)}
            proBuildTree={proBuildTree}
          />
        ) : (
          <Descriptions column={1} colon={true} size="small" layout="horizontal">
            <Descriptions.Item label="上级分项">
              {parentData?.subItemName ?? '--'}
            </Descriptions.Item>
            <Descriptions.Item label="分项名称">{selfData?.subItemName}</Descriptions.Item>
            <Descriptions.Item label="分项类型">{subTypeName ?? '--'}</Descriptions.Item>
            {selfData?.fieldVOList.map((item) => (
              <Descriptions.Item
                label={formFieldCodeMap.get(item.fieldCode)?.fieldVO.fieldName}
                key={item.id}
              >
                {((item: EnergyGraph.EnergyGraphFieldVOList) => {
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
    </div>
  )
}
export default React.forwardRef(editForm)
