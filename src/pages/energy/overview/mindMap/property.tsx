import { useApi } from '@hooks'
import styles from './info.module.less'
import type { EnergyOverview } from '@/api/energy'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Descriptions, Tag } from 'antd'

interface SubTypeItem {
  value: string
  label: string
  id: number
  subItemTypeName: string
  subItemTypeCode: string
}
interface IP {
  id?: string
  projectId?: number
}
const Property: React.FC<IP> = ({ id, projectId }) => {
  const { useCommonApi } = useApi('EnergyGraph')
  const { property, querySubitemPropertyApi } = useCommonApi()

  const { useEnergyItemCfgApi, useEnergyFormCfgApi } = useApi('EnergyCfg')
  const { treeData, queryEnergyTreeDataApi } = useEnergyItemCfgApi()
  const { formFieldCodeMap, queryEnergyListApi } = useEnergyFormCfgApi()
  const [subItemTypeId, setSubItemTypeId] = useState<number>()

  const subTypeItems = useMemo(() => {
    if (!property?.subTypeCode) return undefined
    let cache = treeData
    const nameArr: SubTypeItem[] = []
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

  // 获取分项 属性
  const fetchProperty = useCallback(() => {
    if (id !== undefined) querySubitemPropertyApi.run({ subItemId: id })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  useEffect(() => {
    fetchProperty()
  }, [fetchProperty])
  // 获取分项 类型树
  const fetchSubTypeTree = useCallback(() => {
    if (projectId !== undefined) {
      queryEnergyTreeDataApi.run({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])
  useEffect(() => {
    fetchSubTypeTree()
  }, [fetchSubTypeTree])
  // 获取 分项字段 映射map
  const fetchList = useCallback(() => {
    if (!subItemTypeId) return
    queryEnergyListApi.run({ subItemTypeId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (!projectId) {
      return
    }
    fetchProBuildTree({
      projectId,
      hasFloor: true,
    })
  }, [fetchProBuildTree, projectId])

  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <div className={styles.title}>分项属性</div>
      </div>
      <Descriptions column={1} colon={true} size="small" layout="horizontal">
        <Descriptions.Item label="上级分项">{property?.parentName ?? '--'}</Descriptions.Item>
        <Descriptions.Item label="分项名称">{property?.subItemName}</Descriptions.Item>
        <Descriptions.Item label="分项类型">{subTypeName ?? '--'}</Descriptions.Item>
        {property?.fieldVOList.map((item) => (
          <Descriptions.Item
            label={formFieldCodeMap.get(item.fieldCode)?.fieldVO.fieldName}
            key={item.id}
          >
            {((o: EnergyOverview.fieldVOList) => {
              const fieldType = formFieldCodeMap.get(o.fieldCode)?.fieldVO.fieldType
              const fieldUnit = formFieldCodeMap.get(o.fieldCode)?.fieldVO.unit
              const isTextInput = fieldType === undefined ? false : [0, 1].includes(fieldType)
              const isSelectBox = fieldType === undefined ? false : [4, 5].includes(fieldType)
              if (isSelectBox) {
                const values = o.fieldValue.split('|')
                // eslint-disable-next-line react/no-array-index-key
                return values.map((v, i) => <Tag key={i}>{v}</Tag>)
              } else if (fieldType === 2) {
                return (
                  <a href={o.fieldValueUrl} download target="_blank" rel="noreferrer">
                    下载
                  </a>
                )
              } else if (fieldType === 6) {
                return renderProBuildName(o.fieldValue)
              } else {
                return [o.fieldValue, '   ', isTextInput ? fieldUnit : null]
              }
            })(item)}
          </Descriptions.Item>
        ))}
      </Descriptions>
    </div>
  )
}
export default Property
