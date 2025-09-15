/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:17:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import React, { useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { useApi } from '@/hooks'
import styles from './tree.module.less'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
interface IP {
  onSelect?: (data: AreaTreeType) => void
  parentSelect?: boolean
  projectId?: number
  hasFloor?: boolean
}

export interface IR {
  init?: () => void
}

const AreaTree: React.ForwardRefRenderFunction<IR, IP> = (
  { onSelect, parentSelect = true, projectId, hasFloor },
  ref,
) => {
  const {
    Common: { useProBuildTreeApi },
  } = useApi('Integration')
  const { fetchProBuildTree, proBuildTree } = useProBuildTreeApi()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const handleSelect = useCallback(
    (ids: any, info: any) => {
      if (!ids.length) {
        return
      }
      const { node } = info
      if (!parentSelect && node.dataType === 'project') {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((k) => k !== node.key)
          }
          return [...keys, node.key]
        })
        return
      }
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
    [onSelect, parentSelect],
  )

  useEffect(() => {
    fetchProBuildTree({
      projectId,
      hasFloor,
    })
  }, [fetchProBuildTree, hasFloor, projectId])

  const init = useCallback(() => {
    if (!proBuildTree.length) {
      return
    }
    if (parentSelect) {
      setSelectedKeys([proBuildTree[0].key])
      onSelect?.(proBuildTree[0])
    } else {
      const first = proBuildTree.find((item) => item.children.length > 0)
      if (!first) {
        return
      }
      setExpandedKeys([first.key])
      setSelectedKeys([first.children[0].key])
      onSelect?.(first.children[0])
    }
  }, [onSelect, parentSelect, proBuildTree])

  useEffect(() => {
    init()
  }, [init])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  useEffect(() => {
    if (proBuildTree.length === 1 && proBuildTree[0].children?.length) {
      setExpandedKeys([proBuildTree[0].key])
    }
  }, [proBuildTree])

  useImperativeHandle(ref, () => ({ init }))
  return (
    <Tree
      className={styles.tree}
      treeData={proBuildTree}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={onExpand}
    />
  )
}
export default React.forwardRef(AreaTree)
