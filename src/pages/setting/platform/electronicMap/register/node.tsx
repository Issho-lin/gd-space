/*
 * @Author: linqibin
 * @Date: 2024-01-12 16:05:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-24 09:47:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Dropdown, Menu } from 'antd'
import { Icon, Svg } from '@/components'
import { useEffect, useState } from 'react'
import type { Graph, Node } from '@antv/x6'
import styles from './node.module.less'
import { useTranslation } from 'react-i18next'

export const DragNode: React.FC<{
  node: Node
}> = ({ node }) => {
  const { subCategoryId } = node.getData() || {}
  return (
    <div className={styles.node}>
      <Icon className={styles.icon} name={subCategoryId} size={13} color="#ffffff" />
      <Svg name="emap_point" width="30px" height="30px" />
    </div>
  )
}

const CustomNode: React.FC<{
  node: Node
  graph?: Graph
  onContextMenu?: (key: string, node: Node) => void
}> = ({ node, graph, onContextMenu }) => {
  const { t } = useTranslation('platform')
  const { subCategoryId, name } = node.getData() || {}
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    graph?.on('blank:mousewheel', () => {
      setVisible(false)
    })
    graph?.on('cell:mousewheel', () => {
      setVisible(false)
    })
    return () => {
      graph?.off('blank:mousewheel')
      graph?.off('cell:mousewheel')
    }
  }, [graph])
  return (
    <Dropdown
      overlay={
        <Menu
          onClick={(e) => {
            onContextMenu?.(e.key, node)
            setVisible(false)
          }}
        >
          <Menu.Item key="view">{t('$查看$')}</Menu.Item>
          <Menu.Item key="delete">{t('$删除$')}</Menu.Item>
        </Menu>
      }
      trigger={['contextMenu']}
      open={visible}
      onOpenChange={setVisible}
      // @ts-ignore
      getPopupContainer={() => document.getElementById('canvas')}
    >
      <div className={styles.node} title={name}>
        <span className={styles.dataName}>{name}</span>
        <Icon className={styles.icon} name={subCategoryId} size={13} color="#ffffff" />
        <Svg name="emap_point" width="30px" height="30px" />
      </div>
    </Dropdown>
  )
}
export default CustomNode
