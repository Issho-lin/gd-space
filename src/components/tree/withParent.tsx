/*
 * @Author: linqibin
 * @Date: 2021-12-14 15:50:54
 * @LastEditors: linqibin
 * @LastEditTime: 2022-10-31 16:01:12
 * @Description: 树选择，提交附带父节点id
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useEffect } from 'react'
import { TreeSelect, Tree } from 'antd'
import { buildTreeOffspringMap } from '@/utils/format'
import type { TreeDataNode } from 'antd'

const loopParent = (tree: { value: any; parent: any }, arr: any[]) => {
  arr.push(tree.value)
  if (tree.parent) {
    loopParent(tree.parent, arr)
  }
  return arr
}

const TreeSelectWithParent: React.FC<{
  treeData: TreeDataNode[]
  onChange?: (data: any) => void
  selector?: boolean
  checkedKeys?: any[]
  onCheck?: (key: any) => void
  placeholder?: string
}> = ({ treeData, selector, checkedKeys, onCheck, onChange, placeholder }) => {
  const [selectedKeys, setSelectedKeys] = useState<any[]>([])
  const data = useMemo(() => {
    if (Array.isArray(treeData) && treeData.length > 0) {
      return buildTreeOffspringMap(treeData)
    }
    return {}
  }, [treeData])

  useEffect(() => {
    try {
      if (Array.isArray(checkedKeys)) {
        const parentValues: any[] = []
        // console.time()
        checkedKeys.forEach((k) => {
          const { parent } = data[k]
          if (parent) {
            parentValues.push(...loopParent(parent, []))
          }
        })
        // console.timeEnd()
        setSelectedKeys([...new Set([...parentValues, ...checkedKeys])])
      }
    } catch (err) {}
  }, [checkedKeys, data])

  useEffect(() => {
    onChange?.(selectedKeys)
  }, [onChange, selectedKeys])
  if (selector) {
    return (
      <TreeSelect
        treeCheckable
        maxTagCount={5}
        showCheckedStrategy="SHOW_ALL"
        treeData={treeData}
        onChange={onCheck}
        treeNodeFilterProp="title"
        placeholder={placeholder}
      />
    )
  }
  return (
    <Tree
      checkable
      treeData={treeData}
      onCheck={(keys) => onCheck?.(keys)}
      checkedKeys={checkedKeys}
    />
  )
}

export default TreeSelectWithParent
