/*
 * @Author: linqibin
 * @Date: 2021-12-14 15:50:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 11:43:30
 * @Description: 树选择，提交附带父节点id，选择父节点自动全选子节点，选择子节点不影响父节点
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Tree } from 'antd'
import { useMemo } from 'react'
import cx from 'classnames'
import { buildTreeData } from './const'
import styles from './tree.module.less'

const OrgTree: React.FC<{
  onChange?: (data: any, info: any, extra: any) => void
  value?: any[]
  treeData: any
}> = ({ value, onChange, treeData }) => {
  const data = useMemo(() => {
    return buildTreeData(treeData)
  }, [treeData])

  return (
    <Tree
      checkable
      blockNode
      treeData={data}
      onCheck={(e, info) => {
        console.log(e, info)
        onChange?.(
          Array.isArray(e) ? e : e.checked,
          info.checkedNodes.map((item) => item.title),
          info,
        )
      }}
      onSelect={(e, info) => {
        console.log(e, info)
      }}
      checkedKeys={value}
      checkStrictly
      showLine={{ showLeafIcon: false }}
      showIcon={false}
      className={cx(styles['custom-tree'], styles['check-tree'])}
    />
  )
}

export default OrgTree
