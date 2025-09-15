/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-10 09:36:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import styles from './floor.module.less'

interface IProps {
  onChange?: (v?: any) => void
}

const OrgTree: React.FC<IProps> = ({ onChange }) => {
  const { useFetchOrgTreeApi } = useApi('Common')
  const { fetchOrgTree, orgTree } = useFetchOrgTreeApi()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    fetchOrgTree()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      const { node } = info
      if (Array.isArray(node.children) && node.children.length > 0) {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((key) => key !== node.key)
          }
          return [...keys, node.key]
        })
      }
      if (!ids.length) {
        return
      }

      setSelectedKeys(ids)

      onChange?.(node)
    },
    [onChange],
  )

  useEffect(() => {
    if (orgTree.length > 0) {
      const defaultOrg = orgTree[0]
      setExpandedKeys([defaultOrg.key])
      setSelectedKeys([defaultOrg.key])
      onChange?.(defaultOrg)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orgTree])

  return (
    <Tree
      className={styles.tree}
      treeData={orgTree as any}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={onExpand}
    />
  )
}
export default OrgTree
