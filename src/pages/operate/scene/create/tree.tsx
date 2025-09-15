/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:31:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-20 11:02:19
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
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  productId: number
  productCode: string
  productName: string
}
interface IP {
  treeData: DataNode[]
  onSelect?: (info: NodeInfoType) => void
  visible?: boolean
}

const Tree: React.FC<IP> = ({ treeData, onSelect, visible }) => {
  // 选择节点
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>(['all'])
  const handleSelect = useCallback(
    (keys: any, info: any) => {
      if (!keys.length) {
        return
      }
      const { node } = info
      setSelectedKeys(keys)
      onSelect?.({
        categoryId: node.categoryId,
        categoryName: node.categoryName,
        subCategoryId: node.subCategoryId,
        subCategoryName: node.subCategoryName,
        productId: node.productId,
        productCode: node.productCode,
        productName: node.productName,
      })
    },
    [onSelect],
  )
  // 重置
  useEffect(() => {
    if (!visible) {
      setSelectedKeys(['all'])
    }
  }, [visible])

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
