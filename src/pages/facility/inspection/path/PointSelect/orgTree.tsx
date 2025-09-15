/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 08:47:01
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import type { TreeDataNode } from 'antd'
import { Input, Tree } from 'antd'
import type { ChangeEvent } from 'react'
import { useRef } from 'react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './orgTree.module.less'

interface IP {
  onChange?: (value: number) => void
}

const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}

const AreaTree: React.FC<IP> = ({ onChange }) => {
  // 台账
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()
  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])

  const [searchVal, setSearchVal] = useState('')

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])

  const firstKey = useRef<React.Key>()

  const onSelect = (keys: React.Key[]) => {
    if (keys.length) {
      setSelectedKeys(keys)
      onChange?.(keys[0] as number)
    }
  }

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
              <span style={{ color: '#f50', background: '#ffff00' }}>{searchVal}</span>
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
  const orgTree = useMemo(() => {
    function mapData(data: any[]): any[] {
      return data.map((item) => ({
        ...item,
        value: item.id,
        children: item.hasChild ? mapData(item.children) : null,
      }))
    }
    return mapData(assetClassifyTree)
  }, [assetClassifyTree])
  const tree = useMemo(() => {
    const res = treeFilter(orgTree, (node) => {
      return node.title.includes(searchVal)
    })
    return loop(res)
  }, [loop, searchVal, orgTree])
  useEffect(() => {
    if (orgTree?.length) {
      const first = orgTree[0]
      setSelectedKeys([first.id])
      firstKey.current = first.id
      onChange?.(first.id)
    }
  }, [onChange, orgTree])
  const getAllKeys = useCallback(() => {
    const keys: number[] = []
    const getKeys = (data: typeof tree) => {
      data.forEach((item: any) => {
        if (item.children) {
          keys.push(item.key)
          getKeys(item.children)
        }
      })
    }
    getKeys(tree)
    return keys
  }, [tree])

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value)
  }

  useEffect(() => {
    if (searchVal) {
      setExpandedKeys(getAllKeys())
    } else {
      if (firstKey.current) {
        setExpandedKeys([firstKey.current])
      } else {
        setExpandedKeys([])
      }
    }
  }, [getAllKeys, searchVal])

  return (
    <>
      <Input.Search
        value={searchVal}
        onChange={onSearch}
        style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
      />
      <div className={styles['tree-content']}>
        <Tree
          className={styles.tree}
          treeData={tree}
          selectedKeys={selectedKeys}
          onSelect={onSelect}
          expandedKeys={expandedKeys}
          onExpand={(keys) => {
            setExpandedKeys(keys)
          }}
        />
      </div>
    </>
  )
}
export default AreaTree
