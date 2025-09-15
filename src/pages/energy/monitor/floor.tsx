/*
 * @Author: linqibin
 * @Date: 2024-01-03 16:35:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-21 17:03:37
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@/hooks'
import { useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react'
import type { TreeDataNode } from 'antd'
import { Divider, Tree } from 'antd'
import styles from './floor.module.less'
import { Search } from '@components'
import React from 'react'

interface IProps {
  onChange?: (v?: any) => void
  projectId?: number
}

const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}

const FloorTree: React.ForwardRefRenderFunction<any, IProps> = ({ projectId, onChange }, ref) => {
  const { useAreaBuildFloorTree } = useApi('ElectronicMap')
  const { getAreaBuildFloorTree, floorTree } = useAreaBuildFloorTree()

  // const [expandedKeys, setExpandedKeys] = useState<string[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  useEffect(() => {
    if (projectId) {
      getAreaBuildFloorTree({ projectId })
    }
  }, [getAreaBuildFloorTree, projectId])

  // const onExpand = useCallback((keys) => {
  //   setExpandedKeys(keys)
  // }, [])

  const handleSelect = useCallback(
    (ids: any, info: any) => {
      const { node } = info

      // if (node.dataType !== 'floor') {
      //   setExpandedKeys((keys) => {
      //     if (keys.includes(node.key)) {
      //       return keys.filter((key) => key !== node.key)
      //     }
      //     return [...keys, node.key]
      //   })
      // }
      if (!ids.length) {
        return
      }
      setSelectedKeys(ids)
      onChange?.(node)
    },
    [onChange],
  )

  // useEffect(() => {
  //   if (defaultArea) {
  //     // setExpandedKeys([`area-${defaultFloor.areaCode}`, `build-${defaultFloor.parentId}`])
  //     setSelectedKeys([defaultArea.key])
  //     onChange?.(defaultArea)
  //   }
  // }, [defaultArea, onChange])

  const [searchVal, setSearchVal] = useState('')

  const handleSearchOrg = useCallback((e) => {
    const { value } = e.target
    setSearchVal(value)
  }, [])

  const loop: any = useCallback(
    (data: (TreeDataNode & { title: string })[]) => {
      return data.map((item) => {
        const index = item.title.indexOf(searchVal)
        const beforeStr = item.title.substring(0, index)
        const afterStr = item.title.substring(index + searchVal.length)

        const title =
          index > -1 ? (
            <span>
              {beforeStr}
              <span style={{ color: '#f50' }}>{searchVal}</span>
              {afterStr}
            </span>
          ) : (
            <span>{item.title}</span>
          )
        if (item.children) {
          return { ...item, title, children: loop(item.children) }
        }

        return {
          ...item,
          title,
        }
      })
    },
    [searchVal],
  )

  const tree = useMemo(() => {
    const res = treeFilter(floorTree, (node) => {
      return node.title.includes(searchVal)
    })
    return loop(res)
  }, [loop, searchVal, floorTree])

  const onReset = () => {
    setSelectedKeys([])
    onChange?.(null)
  }

  useImperativeHandle(ref, () => ({ reset: onReset }))

  return (
    <>
      <Search style={{ width: 165 }} onChange={handleSearchOrg} />
      <Divider />
      {!!floorTree?.length && (
        <Tree
          className={styles.tree}
          treeData={tree}
          selectedKeys={selectedKeys}
          onSelect={handleSelect}
          defaultExpandAll
          // expandedKeys={expandedKeys}
          // onExpand={onExpand}
        />
      )}
    </>
  )
}
export default React.forwardRef(FloorTree)
