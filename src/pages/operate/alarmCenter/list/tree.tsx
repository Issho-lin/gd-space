/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:06:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import React, { useCallback, useEffect, useImperativeHandle, useState } from 'react'
import styles from './tree.module.less'
import { useApi } from '@/hooks'
interface IP {
  onSelect?: (data: any) => void
  parentSelect?: boolean
  projectId?: number
}

export interface IR {
  init?: () => void
}

const AreaTree: React.ForwardRefRenderFunction<IR, IP> = ({ onSelect }, ref) => {
  const { useAlarmCenterApi } = useApi('AlarmCenter')
  const { alarmTreeList, fetchAlarmTreeList } = useAlarmCenterApi()

  useEffect(() => {
    fetchAlarmTreeList()
  }, [fetchAlarmTreeList])

  const [expandedKeys, setExpandedKeys] = useState<number[]>([])
  const [selectedKeys, setSelectedKeys] = useState<number[]>([])
  const handleSelect = useCallback(
    (ids: any, info: any) => {
      if (!ids.length) {
        return
      }
      const { node } = info

      if (!node.categoryId) {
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
        projectId: node.projectId,
        title: node.title,
        children: node.children,
        categoryId: node.categoryId,
        subCategoryId: node.subCategoryId,
      })
    },
    [onSelect],
  )

  const init = useCallback(() => {
    if (!alarmTreeList.length) {
      return
    }

    setSelectedKeys([alarmTreeList[0].key])
    onSelect?.(alarmTreeList[0])

    alarmTreeList?.map((item) => {
      if (item.children && item.children?.length !== 0) {
        setExpandedKeys((p) => [...p, item.key])
        item.children.map((child: any) => {
          if (child.children && child.children?.length !== 0) {
            setExpandedKeys((p) => [...p, child.key])
          }
        })
      }
    })
  }, [onSelect, alarmTreeList])

  useEffect(() => {
    init()
  }, [init])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  useImperativeHandle(ref, () => ({ init }))
  return (
    <Tree
      className={styles.tree}
      treeData={alarmTreeList}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={onExpand}
      autoExpandParent={true}
    />
  )
}
export default React.forwardRef(AreaTree)
