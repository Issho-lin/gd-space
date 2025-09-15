/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:31:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-26 11:28:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree as AntdTree } from 'antd'
import { useCallback } from 'react'
import { buildTreeData } from '../const'
import styles from './tree.module.less'

interface IP {
  treeData?: any[]
}

const Tree: React.FC<IP> = ({ treeData }) => {
  const formatData = useCallback((data: any) => {
    for (const item of data) {
      if (!item.label) {
        item.label = item.title
      }
      item.title = (
        <div className={styles.node}>
          <div className={styles['node-label']}>{item.label}</div>
          <div className={styles.tags}>
            {item.conditionTags?.map((c: any) => (
              <span key={c.id} className={styles.tag}>
                {c.content}
              </span>
            ))}
          </div>
        </div>
      )
      if (item.children?.length > 0) {
        formatData(item.children)
      }
    }
    return data
  }, [])

  return (
    <AntdTree
      treeData={formatData(buildTreeData(treeData))}
      showLine={{ showLeafIcon: false }}
      className={styles['custom-tree']}
      defaultExpandAll
    />
  )
}
export default Tree
