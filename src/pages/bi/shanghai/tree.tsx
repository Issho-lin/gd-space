/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 14:23:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi, useLocation } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Tree } from 'antd'
import styles from './tree.module.less'
import { getAllTreeNode } from '@/utils/tree'
import { Icon } from '@components'
import cx from 'classnames'

interface IProps {
  onChange?: (v?: any) => void
  collapsed?: boolean
  onCollapsed?: () => void
  projectIds?: string
}

const OrgProjectTree: React.FC<IProps> = ({ onChange, collapsed, onCollapsed, projectIds }) => {
  const { useMapOrgRes } = useApi('ElectronicMap')
  const { getMapOrgRes, mapOrgRes } = useMapOrgRes()
  const { useDevStatApi } = useApi('SecurityDevice')
  const { data } = useDevStatApi(projectIds)

  const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    getMapOrgRes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { query } = useLocation<{ orgId: string }>()

  useEffect(() => {
    if (mapOrgRes?.length > 0 && query.orgId) {
      const list = getAllTreeNode(mapOrgRes)
      const cur = list.find((item) => `${item.orgId}` === `${query.orgId}`)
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

      // if (node.orgType === '1') {
      //   setExpandedKeys((keys) => {
      //     if (keys.includes(node.key)) {
      //       return keys.filter((key) => key !== node.key)
      //     }
      //     return [...keys, node.key]
      //   })
      // }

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
    <div className={cx(styles['left-tree'], { [styles.collapsed]: collapsed })}>
      {!!data && (
        <div className={styles.online}>
          <div className={styles.statis_item}>
            <div className={styles.icon}>
              <Icon name="device_sum" size={24} color="#e0e1e0" />
            </div>
            <div className={styles.info}>
              <span className={styles.statis_label}>在线数</span>
              <span className={styles.statis_value}>{Number(data.onLine).toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
      <div className={styles['tree-scroll']}>
        <Tree
          className={styles.tree}
          treeData={mapOrgRes}
          selectedKeys={selectedKeys}
          onSelect={handleSelect}
          expandedKeys={expandedKeys}
          onExpand={onExpand}
          showIcon
        />
      </div>
      <div className={styles.collapse} onClick={onCollapsed} title={collapsed ? '展开' : '收起'}>
        <Icon className={styles.collapse_icon} color="#ffffff" name="dropdown" />
      </div>
    </div>
  )
}
export default OrgProjectTree
