/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:31:00
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 15:19:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree as AntdTree } from 'antd'
import type { DataNode } from 'antd/lib/tree'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './tree.module.less'

export type NodeInfoType = {
  categoryId: string
  categoryName?: string
  subCategoryId: string
  subCategoryName?: string
  productId: number
  productCode: string
  productName?: string
}
interface IP {
  treeData: DataNode[]
  onSelect?: (info: NodeInfoType) => void
  visible?: boolean
}

const Tree: React.FC<IP> = ({ treeData, onSelect, visible }) => {
  // 选择节点
  const [selectedKeys, setSelectedKeys] = useState<any[]>(['all'])
  const handleSelect = useCallback(
    (keys: any, info: any) => {
      const { node } = info
      const level = node.level

      if (!keys.length || level !== 3) {
        return
      }

      setSelectedKeys(keys)

      onSelect?.({
        categoryId: level === 1 ? node.dataId : level === 2 ? node.parentId : undefined,
        subCategoryId: level === 1 ? undefined : level === 2 ? node.dataId : node.parentId,
        productId: level === 1 ? undefined : level === 2 ? undefined : node.dataId,
        productCode: level === 1 ? undefined : level === 2 ? undefined : node.extra.productCode,
      })
    },
    [onSelect],
  )
  // 重置
  useEffect(() => {
    if (!visible) {
      setSelectedKeys(['all'])
    } else {
      const node: any = treeData?.[0]?.children?.[0]?.children?.[0]

      if (!!node) {
        setSelectedKeys([node?.dataId])

        onSelect?.({
          categoryId: undefined,
          subCategoryId: node?.parentId,
          productId: node?.dataId,
          productCode: node?.extra.productCode,
        })
      }
    }
  }, [onSelect, treeData, visible])

  if (!treeData.length) {
    return null
  }
  return (
    <AntdTree
      treeData={treeData}
      showLine={{ showLeafIcon: false }}
      className={styles['custom-tree']}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      defaultExpandAll
    />
  )
}
export default Tree
