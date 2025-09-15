/*
 * @Author: linqibin
 * @Date: 2021-12-15 09:48:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-18 18:22:29
 * @Description: 树选择，父子互斥，兄弟共存
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useMemo } from 'react'
import { TreeSelect } from 'antd'
import { buildTreeOffspringMap } from '@/utils/format'
import type { TreeDataNode } from 'antd'

const reconcileParent = (tree: { value: any; parent: any }, arr: any[]) => {
  if (!tree) {
    return arr
  }
  arr.push(tree.value)
  if (tree.parent) {
    reconcileParent(tree.parent, arr)
  }
  return arr
}

const reconcileChildren = (tree: any, arr: any[]) => {
  if (!tree) {
    return arr
  }
  for (const item of tree) {
    arr.push(item.value)
    if (Array.isArray(item.children) && item.children.length > 0) {
      reconcileChildren(item.children, arr)
    }
  }
  return arr
}

const TreeSelectWithoutParentAndChild: React.FC<{
  treeData: TreeDataNode[]
  onChange?: (keys: any) => void
  value?: any[]
  placeholder?: string
  style?: React.CSSProperties
}> = ({ treeData, onChange, value, placeholder, style }) => {
  const data = useMemo(() => {
    if (Array.isArray(treeData) && treeData.length > 0) {
      return buildTreeOffspringMap(treeData)
    }
    return {}
  }, [treeData])

  const handleChange = useCallback(
    (values, _label, extra) => {
      try {
        const { triggerValue, checked } = extra
        if (checked) {
          const { parent, children } = data[triggerValue]
          const parentValues = reconcileParent(parent, [])
          const childrenValues = reconcileChildren(children, [])
          onChange?.(
            values.filter((item: { value: any }) => {
              return !parentValues.includes(item.value) && !childrenValues.includes(item.value)
            }),
          )
        } else {
          onChange?.(values)
        }
      } catch (err) {}
    },
    [data, onChange],
  )

  return (
    <TreeSelect
      treeCheckable
      treeCheckStrictly
      treeData={treeData}
      onChange={handleChange}
      value={value}
      multiple
      treeNodeFilterProp="title"
      placeholder={placeholder}
      style={style}
    />
  )
}
export default TreeSelectWithoutParentAndChild
