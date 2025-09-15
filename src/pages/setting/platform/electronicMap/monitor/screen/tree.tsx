/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-23 08:59:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi, useLocation } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import styles from './tree.module.less'
import { getAllTreeNode } from '@/utils/tree'

interface IProps {
  onChange?: (v?: any) => void
}

const OrgProjectTree: React.FC<IProps> = ({ onChange }) => {
  const { useUserOrgProj } = useApi('ElectronicMap')
  const { getUserOrgProj, orgProjTree } = useUserOrgProj()

  const { query } = useLocation<{ projectId: number }>()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    getUserOrgProj()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (query.projectId && orgProjTree?.length > 0) {
      const list = getAllTreeNode(orgProjTree)
      const cur = list.find((item) => `${item.orgId}` === `${query.projectId}`)
      if (!cur) return
      setExpandedKeys(cur.path)
      setSelectedKeys([cur.key])
      onChange?.(cur)
    } else if (orgProjTree?.length > 0) {
      const list = getAllTreeNode(orgProjTree)
      const cur = list.find((item) => `${item.orgType}` === '0')
      if (!cur) return
      setExpandedKeys(cur.path)
      setSelectedKeys([cur.key])
      onChange?.(cur)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orgProjTree, query.projectId])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      const { node } = info

      if (node.orgType === '1') {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((key) => key !== node.key)
          }
          return [...keys, node.key]
        })
        return
      }

      setSelectedKeys(ids)

      if (node.orgType === '0') {
        onChange?.(node)
      }
    },
    [onChange],
  )

  if (!orgProjTree?.length) {
    return null
  }

  return (
    <Tree
      className={styles.tree}
      treeData={orgProjTree}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={onExpand}
    />
  )
}
export default OrgProjectTree
