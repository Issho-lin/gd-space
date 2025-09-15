/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-23 11:01:19
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi, useLocation } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import styles from './screenTree.module.less'
import { getAllTreeNode } from '@/utils/tree'

interface IProps {
  onChange?: (v?: any) => void
}

const OrgProjectTree: React.FC<IProps> = ({ onChange }) => {
  const { useMapOrgRes } = useApi('ElectronicMap')
  const { getMapOrgRes, mapOrgRes } = useMapOrgRes()

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    getMapOrgRes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { query } = useLocation<{ projectId: string }>()

  useEffect(() => {
    if (mapOrgRes?.length > 0 && query.projectId) {
      const list = getAllTreeNode(mapOrgRes)
      const cur = list.find((item) => `${item.orgId}` === `${query.projectId}`)
      if (!cur) return
      setExpandedKeys([...cur.path, cur.key])
      setSelectedKeys([cur.key])
      onChange?.(cur)
    } else if (mapOrgRes?.length > 0) {
      const cur = mapOrgRes[0]
      if (!cur) return
      setExpandedKeys([cur.key])
      setSelectedKeys([cur.key])
      onChange?.(cur)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapOrgRes])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      const { node } = info

      console.log(node)

      if (node.orgType === '1') {
        setExpandedKeys((keys) => {
          if (keys.includes(node.key)) {
            return keys.filter((key) => key !== node.key)
          }
          return [...keys, node.key]
        })
        return
      }

      if (ids.length > 0) {
        setSelectedKeys(ids)
        onChange?.(node)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  if (!mapOrgRes?.length) {
    return null
  }

  return (
    <div className={styles['left-tree']}>
      <Tree
        className={styles.tree}
        treeData={mapOrgRes}
        selectedKeys={selectedKeys}
        onSelect={handleSelect}
        expandedKeys={expandedKeys}
        onExpand={onExpand}
      />
    </div>
  )
}
export default OrgProjectTree
