/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 17:00:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { Input, Tree } from 'antd'
import React, { useEffect, useState } from 'react'
import styles from './tree.module.less'

interface IP {
  onCheck?: (keys: React.Key[]) => void
}

const AreaTree: React.FC<IP> = ({ onCheck }) => {
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { getAssetClassifyTree, assetClassifyTree } = useAssetClassifyApi()

  const [searchKey, setSearchKey] = useState<string>()

  useEffect(() => {
    getAssetClassifyTree({ searchKey })
  }, [getAssetClassifyTree, searchKey])

  const handleCheck = (_keys: React.Key[], info: { checkedNodes: typeof assetClassifyTree }) => {
    const { checkedNodes } = info
    onCheck?.(checkedNodes.filter((item) => !item.hasChild).map((item) => item.key))
  }

  return (
    <div className={styles['tree-container']}>
      <div className={styles.search}>
        <h3 className={styles.title}>设备资产分类</h3>
        {/* <ProjectSelect onChange={onProjectChange} /> */}
        <Input.Search
          placeholder="请输入资产分类"
          style={{ width: '100%' }}
          onSearch={setSearchKey}
        />
      </div>
      <Tree
        className={styles.tree}
        checkable
        treeData={assetClassifyTree as any[]}
        onCheck={handleCheck as any}
      />
    </div>
  )
}
export default AreaTree
