/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 17:09:39
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import type { TreeDataNode } from 'antd'
import { Tree } from 'antd'
// import type { ChangeEvent } from 'react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './category.module.less'

export type CategoryValue = {
  categoryId: string
  subCategoryId?: string
}
interface IP {
  onChange?: (value: CategoryValue) => void
  visible: boolean
}

const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}

const CategoryTree: React.FC<IP> = ({ onChange, visible }) => {
  const {
    AssetLedger: { useAssetDeviceApi },
  } = useApi('Facility')
  const { getProductCategoryTree, productCategoryTree } = useAssetDeviceApi()

  useEffect(() => {
    getProductCategoryTree()
  }, [getProductCategoryTree])

  const [searchVal] = useState('')

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])

  const onSelect = (keys: React.Key[], info: any) => {
    if (keys.length) {
      setSelectedKeys(keys)
      const { categoryId, subCategoryId } = info.node
      onChange?.({
        categoryId,
        subCategoryId,
      })
    }
  }

  useEffect(() => {
    if (!visible) {
      return
    }
    if (productCategoryTree?.length) {
      const first = productCategoryTree[0]
      setSelectedKeys([first.key])
      onChange?.({
        categoryId: first.key,
      })
    }
  }, [onChange, productCategoryTree, visible])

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

  useEffect(() => {
    console.log(expandedKeys)
  }, [expandedKeys])

  const tree = useMemo(() => {
    const res = treeFilter(productCategoryTree, (node) => {
      return node.title.includes(searchVal)
    })
    return loop(res)
  }, [loop, searchVal, productCategoryTree])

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

  // const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
  //   setSearchVal(e.target.value)
  // }

  useEffect(() => {
    if (searchVal) {
      setExpandedKeys(getAllKeys())
    } else {
      setExpandedKeys([])
    }
  }, [getAllKeys, searchVal])

  return (
    <>
      {/* <Input.Search
        value={searchVal}
        onChange={onSearch}
        style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
      /> */}
      <div className={styles['tree-content']}>
        <Tree
          className={styles.tree}
          treeData={tree}
          selectedKeys={selectedKeys}
          onSelect={onSelect}
          expandedKeys={expandedKeys}
          onExpand={(keys) => {
            console.log(keys)
            setExpandedKeys(keys)
          }}
        />
      </div>
    </>
  )
}
export default CategoryTree
