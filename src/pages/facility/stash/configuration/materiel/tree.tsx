/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 11:31:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { Input, Tree } from 'antd'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './tree.module.less'

interface IP {
  onCheck?: (keys: React.Key[]) => void
}

const AreaTree: React.FC<IP> = ({ onCheck }) => {
  const [searchKey, setSearchKey] = useState<string>()

  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()

  const fetchList = useCallback(() => {
    getStashClassifyTree({ classificationName: searchKey })
  }, [getStashClassifyTree, searchKey])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleCheck = (_keys: React.Key[], info: { checkedNodes: typeof stashClassifyTree }) => {
    const { checkedNodes } = info
    // @ts-ignore
    onCheck?.(checkedNodes.filter((item) => !item.hasChild).map((item) => item.key))
  }

  return (
    <div className={styles['tree-container']}>
      <div className={styles.search}>
        <h3 className={styles.title}>物料分类</h3>
        <Input.Search
          placeholder="请输入物料分类"
          style={{ width: '100%' }}
          onSearch={setSearchKey}
        />
      </div>
      <Tree
        className={styles.tree}
        checkable
        treeData={stashClassifyTree as any[]}
        onCheck={handleCheck as any}
        fieldNames={{ title: 'classificationName', key: 'id' }}
      />
    </div>
  )
}
export default AreaTree
