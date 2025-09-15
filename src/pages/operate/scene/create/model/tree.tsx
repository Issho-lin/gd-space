/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:31:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-21 11:08:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { Tree as AntdTree, message } from 'antd'
import { useCallback } from 'react'
import { buildTreeData } from '../const'
import styles from './tree.module.less'

interface IP {
  treeData?: any[]
  onAddCondition?: (info: any) => void
  onDeleteNode?: (info: any) => void
  onDeleteCondition?: (node: any, condition: any) => void
  type?: string
}

const _treeData = [
  {
    key: 1,
    title: '大华视频系列产品',
    children: [
      {
        key: 2,
        title: '三期车库入口',
        tags: ['摄像头运行状态大于等于48', '设备序列号大于12', '视频推流状态小于等于20'],
      },
      {
        key: 3,
        title: '三期车库入口',
      },
      {
        key: 4,
        title: '三期车库入口',
      },
      {
        key: 5,
        title: '三期车库入口',
      },
    ],
  },
]

const Tree: React.FC<IP> = ({
  treeData = _treeData,
  onAddCondition,
  onDeleteNode,
  onDeleteCondition,
  type,
}) => {
  const formatData = useCallback(
    (data: any) => {
      // console.log(data)
      for (const item of data) {
        // console.log(item)
        if (!item.label) {
          item.label = item.title
        }
        item.title = (
          <div className={styles.node}>
            <div className={styles['node-label']}>
              {item.label}
              <Icon name="delete" color="#2878ff" onClick={() => onDeleteNode?.(item)} />
            </div>
            <div className={styles.tags}>
              {item.conditionTags?.map((c: any) => (
                <span key={c.id} className={styles.tag}>
                  {c.content}
                  <i className={styles['close-tag']} onClick={() => onDeleteCondition?.(item, c)}>
                    <Icon name="close" size={12} />
                  </i>
                </span>
              ))}
              {item.level > 1 && (
                <a
                  className={styles.add}
                  onClick={() => {
                    if (type === 'limit' && item.conditionTags?.length >= 5) {
                      message.info('单个规则最多设置5个限制条件')
                      return
                    }
                    onAddCondition?.(item)
                  }}
                >
                  <Icon name="add" color="#2878ff" />
                </a>
              )}
            </div>
          </div>
        )
        if (item.children?.length > 0) {
          formatData(item.children)
        }
      }
      return data
    },
    [onAddCondition, onDeleteCondition, onDeleteNode, type],
  )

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
