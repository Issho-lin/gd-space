/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:59:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import React, { useCallback, useEffect, useState } from 'react'
import { useApi } from '@/hooks'
import styles from './tree.module.less'
import type { GroupTreeType } from '@/hooks/useApi/integration/lighting'

interface IP {
  onSelect?: (data: GroupTreeType) => void
}

const LoopGroupTree: React.FC<IP> = ({ onSelect }) => {
  const {
    Lighting: { useLightLoopApi },
  } = useApi('Integration')
  const { fetchLightLoopGroupTree, loopGroupTree } = useLightLoopApi()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const handleSelect = useCallback(
    (ids: any, info: any) => {
      if (!ids.length) {
        return
      }
      const { node } = info
      setSelectedKeys(ids)
      onSelect?.({
        dataType: node.dataType,
        key: node.key,
        dataId: node.dataId,
        projectId: node.projectId,
        title: node.title,
        children: node.children,
      })
    },
    [onSelect],
  )

  useEffect(() => {
    fetchLightLoopGroupTree()
  }, [fetchLightLoopGroupTree])

  const init = useCallback(() => {
    if (!loopGroupTree.length) {
      return
    }
    setSelectedKeys([loopGroupTree[0].key])
    onSelect?.(loopGroupTree[0])
  }, [onSelect, loopGroupTree])

  useEffect(() => {
    init()
  }, [init])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  useEffect(() => {
    if (loopGroupTree.length === 1 && loopGroupTree[0].children?.length) {
      setExpandedKeys([loopGroupTree[0].key])
    }
  }, [loopGroupTree])

  return (
    <Tree
      className={styles.tree}
      treeData={loopGroupTree}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={onExpand}
    />
  )
}
export default LoopGroupTree
