/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 11:23:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { message, Tree } from 'antd'
import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { useApi } from '@/hooks'
import styles from './tree.module.less'
import type { AreaTreeType } from '@/hooks/useApi/lighting/system'
import { Loading } from '@components'

interface IP {
  onSelect?: (data: AreaTreeType) => void
  parentSelect?: boolean
  isEdit: boolean
}

export interface IR {
  init?: () => void
  refresh: () => void
}

const AreaTree: React.ForwardRefRenderFunction<IR, IP> = (
  { onSelect, parentSelect = false, isEdit },
  ref,
) => {
  const {
    LightingSystem: { useLightingSystemAreaApi },
  } = useApi('Lighting')
  const { getAreaTree, areaTree, loading } = useLightingSystemAreaApi()

  const [expandedKeys, setExpandedKeys] = useState<number[]>([])
  const [selectedKeys, setSelectedKeys] = useState<number[]>([])

  useEffect(() => {
    console.log(isEdit)
  }, [isEdit])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      if (isEdit) {
        message.info('请先保存画布！')
        return
      }
      if (!ids.length) {
        return
      }
      const { node } = info
      console.log(node)

      if (!parentSelect && node.level === 0) {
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
        key: node.key,
        title: node.title,
        level: node.level,
        children: node.children,
        position: node.position,
      })
    },
    [isEdit, onSelect, parentSelect],
  )

  useEffect(() => {
    getAreaTree()
  }, [getAreaTree])

  const isInit = useRef(true)

  const init = useCallback(() => {
    if (!isInit.current) {
      return
    }
    if (!areaTree.length) {
      return
    }
    isInit.current = false
    if (parentSelect) {
      setSelectedKeys([areaTree[0].key])
      onSelect?.(areaTree[0])
    } else {
      const first = areaTree.find((item) => item.children.length > 0)
      if (!first) {
        return
      }
      setExpandedKeys([first.key])
      setSelectedKeys([first.children[0].key])
      onSelect?.(first.children[0])
    }
  }, [areaTree, onSelect, parentSelect])

  useEffect(() => {
    init()
  }, [init])

  const onExpand = useCallback((keys) => {
    setExpandedKeys(keys)
  }, [])

  useEffect(() => {
    if (areaTree.length === 1 && areaTree[0].children?.length) {
      setExpandedKeys([areaTree[0].key])
    }
  }, [areaTree])

  useImperativeHandle(ref, () => ({ init, refresh: getAreaTree }))
  return (
    <>
      <h3 className={styles.title}>
        <span className={styles.text}>系统监测</span>
      </h3>
      <Tree
        className={styles.tree}
        treeData={areaTree}
        selectedKeys={selectedKeys}
        onSelect={handleSelect}
        expandedKeys={expandedKeys}
        onExpand={onExpand}
      />
      <Loading show={loading} />
    </>
  )
}
export default React.forwardRef(AreaTree)
