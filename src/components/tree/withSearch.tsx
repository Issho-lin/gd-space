/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 11:35:48
 * @Description: antd-tree，带关键字搜索功能
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useMemo } from 'react'
import { Tree } from 'antd'
import styles from './withSearch.module.less'
import type { TreeDataNode } from 'antd'
import type { KeyType } from './type'
import { Search } from '@/components'
import { useTranslation } from 'react-i18next'
const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({
      ...node,
    }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}
const TreeWithSearch: React.FC<{
  treeData: TreeDataNode[]
  onSelect: (keys: KeyType[], info: any) => void
  enterButton?: React.ReactNode
}> = ({ treeData, onSelect }) => {
  const { t } = useTranslation('components')
  const [searchVal, setSearchVal] = useState('')
  const handleSearchOrg = useCallback((e) => {
    const { value } = e.target
    setSearchVal(value)
  }, [])
  const loop: any = useCallback(
    (
      data: (TreeDataNode & {
        title: string
      })[],
    ) => {
      return data.map((item) => {
        const index = item.title.indexOf(searchVal)
        const beforeStr = item.title.substring(0, index)
        const afterStr = item.title.substring(index + searchVal.length)
        const title =
          index > -1 ? (
            <span>
              {beforeStr}
              <span
                style={{
                  color: '#f50',
                }}
              >
                {searchVal}
              </span>
              {afterStr}
            </span>
          ) : (
            <span>{item.title}</span>
          )
        if (item.children) {
          return {
            ...item,
            title,
            children: loop(item.children),
          }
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
    const res = treeFilter(treeData, (node) => {
      return node.title.includes(searchVal)
    })
    return loop(res)
  }, [loop, searchVal, treeData])
  return (
    <div className={styles['tree-with-search']}>
      <Search
        placeholder={t('$可输入名称检索$')}
        onChange={handleSearchOrg}
        //enterButton={enterButton}
      />
      <Tree showIcon treeData={tree} onSelect={onSelect} defaultExpandAll />
    </div>
  )
}
export default TreeWithSearch
