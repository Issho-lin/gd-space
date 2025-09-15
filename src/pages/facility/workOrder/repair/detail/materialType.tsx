import { Search } from '@/components'
import { useApi } from '@/hooks'
import type { TreeDataNode } from 'antd'
import { Tree } from 'antd'
// import type { ChangeEvent } from 'react'
import type { ChangeEvent } from 'react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './materialType.module.less'

export type CategoryValue = {
  classificationId?: number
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

const MaterialTypeTree: React.FC<IP> = ({ onChange, visible }) => {
  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const { getStashClassifyTree, stashClassifyTree } = useStashClassifyApi()

  useEffect(() => {
    console.log('visible...', visible)
    if (!visible) return
    getStashClassifyTree({})
  }, [getStashClassifyTree, visible])

  const [searchVal, setSearchVal] = useState('')

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])

  useEffect(() => {
    if (!visible) {
      setSelectedKeys([])
    }
  }, [visible])

  const onSelect = (keys: React.Key[], info: any) => {
    const { node } = info
    if (info.node.hasChild) {
      setExpandedKeys((pre) => {
        if (pre.includes(node.key)) {
          return pre.filter((k) => k !== node.key)
        }
        return [...pre, node.key]
      })
      return
    }
    setSelectedKeys(keys)
    onChange?.({
      classificationId: keys[0] as number,
    })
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

  const tree = useMemo(() => {
    const res = treeFilter(stashClassifyTree, (node) => {
      return node.title.includes(searchVal)
    })
    return loop(res)
  }, [loop, searchVal, stashClassifyTree])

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
      setExpandedKeys([])
    }
  }, [getAllKeys, searchVal])

  return (
    <>
      <Search
        value={searchVal}
        onChange={onSearch}
        placeholder="搜索关键字"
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
            console.log(keys)
            setExpandedKeys(keys)
          }}
        />
      </div>
    </>
  )
}
export default MaterialTypeTree
