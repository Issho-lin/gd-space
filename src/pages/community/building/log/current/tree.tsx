/*
 * @Author: linqibin
 * @Date: 2022-04-27 14:34:18
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-27 10:40:35
 * @Description: 设备树
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import { CaretDownOutlined } from '@ant-design/icons'
import { reconcileFirstNode } from './const'
import styles from './tree.module.less'

// const { TreeNode } = Tree

const DeviceTree: React.FC<{
  onChange?: (key: React.Key, node: any) => void
  treeData: any[]
}> = ({ onChange, treeData }) => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])
  const [curNode, setCurNode] = useState<any>()

  // 更新展开节点
  const updateExpandedKeys = useCallback(
    (key) => {
      if (!key) {
        setExpandedKeys([])
        return
      }
      if (expandedKeys.includes(key)) {
        setExpandedKeys((keys) => keys.filter((k) => k !== key))
      } else {
        setExpandedKeys((keys) => [...keys, key])
      }
    },
    [expandedKeys],
  )
  // 选择节点
  const handleSelect = useCallback(
    (e, item) => {
      const { node } = item
      if (!node) {
        return
      }
      if (!node.children?.length) {
        setSelectedKeys([node.key])
        setCurNode(node)
      } else {
        updateExpandedKeys(e[0])
      }
    },
    [updateExpandedKeys],
  )

  useEffect(() => {
    if (!treeData?.length) {
      return
    }
    const res = reconcileFirstNode(treeData[0])
    setExpandedKeys(res.expandedKeys)
    setSelectedKeys(res.selectedKeys)
    setCurNode(res.node)
  }, [treeData])

  useEffect(() => {
    if (!selectedKeys?.length) {
      return
    }
    onChange?.(selectedKeys[0], curNode)
  }, [curNode, onChange, selectedKeys])

  return (
    <div className={styles.tree}>
      <Tree
        showLine={{ showLeafIcon: false }}
        switcherIcon={<CaretDownOutlined />}
        showIcon
        treeData={treeData}
        onSelect={handleSelect}
        selectedKeys={selectedKeys}
        expandedKeys={expandedKeys}
        onExpand={setExpandedKeys}
      >
        {/* {
           renderTreeNode(treeData)
         } */}
      </Tree>
    </div>
  )
}
export default DeviceTree
