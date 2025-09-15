/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:17:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { Tree } from 'antd'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ProjectSelect from '@/pages/building/monitor/project'
import styles from './tree.module.less'

interface IP {
  onProject?: (id: number) => void
  onCheck?: (keys: React.Key[]) => void
}

const AreaTree: React.FC<IP> = ({ onCheck, onProject }) => {
  const {
    Common: { useProBuildTreeApi },
  } = useApi('Integration')
  const { fetchProBuildTree, proBuildTree } = useProBuildTreeApi()

  const [projectId, setProjectId] = useState<number>()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchProBuildTree({ projectId })
  }, [fetchProBuildTree, projectId])

  const treeData = useMemo(() => {
    return proBuildTree.find((item) => item.projectId === projectId)?.children || []
  }, [proBuildTree, projectId])

  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([])

  const onProjectChange = useCallback(
    (opt) => {
      setCheckedKeys([])
      setProjectId(opt.value)
      onProject?.(opt.value)
    },
    [onProject],
  )

  const handleCheck = useCallback(
    (keys, info) => {
      // console.log(keys, info)
      setCheckedKeys(keys)
      onCheck?.(info.checkedNodes.map((item: any) => item.dataId))
    },
    [onCheck],
  )

  // useEffect(() => {
  //   onCheck?.(checkedKeys)
  // }, [checkedKeys, onCheck])

  return (
    <div className={styles['tree-container']}>
      {/* <h3 className={styles.title}>发布区域</h3> */}
      <div className={styles.project}>
        <ProjectSelect onChange={onProjectChange} />
      </div>
      <Tree
        checkable
        className={styles.tree}
        treeData={treeData}
        onCheck={handleCheck}
        checkedKeys={checkedKeys}
        defaultExpandAll
      />
    </div>
  )
}
export default AreaTree
