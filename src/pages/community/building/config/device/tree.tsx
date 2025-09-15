/*
 * @Author: linqibin
 * @Date: 2022-04-27 14:34:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:29:56
 * @Description: 设备树
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useState } from 'react'
import { Input, message, Tree } from 'antd'
import { Icon, Modal } from '@/components'
import { CaretDownOutlined } from '@ant-design/icons'
import cx from 'classnames'
import styles from './tree.module.less'

type TreeTitleProps = {
  curKey: React.Key
  editId?: React.Key
  editName?: string
  onEdit?: (node: any) => void
  onDelete?: (node: any) => void
  onChange?: (v: string) => void
  onConfirm?: (node: any) => void
  node: any
}

const TreeTitle: React.FC<TreeTitleProps> = ({
  node,
  curKey,
  // onEdit,
  // onDelete,
  editId,
  editName,
  onChange,
  onConfirm,
}) => {
  if (editId === node.key) {
    return (
      <Input
        style={{ height: 26 }}
        value={editName}
        onClick={(e) => {
          e.stopPropagation()
        }}
        autoFocus
        onChange={(e) => {
          onChange?.(e.target.value)
        }}
        suffix={
          <Icon
            name="confirm"
            className={styles['confirm-icon']}
            onClick={(e) => {
              e.stopPropagation()
              onConfirm?.(node)
            }}
          />
        }
      />
    )
  }
  return (
    <div className={cx(styles.title, { [styles.active]: curKey === node.key })}>
      <span className={styles.name} title={node.label}>
        {node.label}
      </span>
      {!!node.count && <span className={styles.count}>{node.count}</span>}
      {/* <div className={styles.action}>
        <Icon
          type="edit2"
          onClick={(e) => {
            e.stopPropagation()
            console.log(node)
            onEdit?.(node)
          }}
          color="#757171"
        />
        <Icon
          type="delete"
          color="#757171"
          onClick={(e) => {
            e.stopPropagation()
            onDelete?.(node)
          }}
        />
      </div> */}
    </div>
  )
}

const DeviceTree: React.FC<{
  onLoadData: any
  treeData: any[]
  onSelect: (node: any) => void
  expandedKeys?: React.Key[]
  selectedKeys: React.Key[]
  onExpand?: (key: React.Key[]) => void
  onEditConfirm?: (id: React.Key, name: string, node: any, cb: () => void) => void
  onDeleteConfirm?: (node: any) => void
  title?: string
  onAdd?: (key: React.Key) => void
}> = ({
  onLoadData,
  treeData,
  onSelect,
  onExpand,
  expandedKeys,
  selectedKeys,
  onEditConfirm,
  onDeleteConfirm,
  title,
  // onAdd,
}) => {
  const [editName, setEditName] = useState('')
  const [editId, setEditId] = useState<React.Key>()
  // const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  // const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])

  // 编辑
  const onEdit = useCallback(
    ({ key, label }) => {
      console.log(key, label)
      if (editId === 'add-item') {
        message.info('请先完成当前新增操作')
        return
      }
      setEditId(key)
      setEditName(label)
    },
    [editId],
  )
  // 删除
  const onDelete = useCallback(
    (node) => {
      Modal.confirm({
        title: `确认删除${node.label}?`,
        onOk: (close) => {
          if (node.key) {
            onDeleteConfirm?.(node)
            close()
          }
        },
      })
    },
    [onDeleteConfirm],
  )
  // 编辑提交
  const onConfirm = useCallback(
    (node) => {
      if (editId) {
        onEditConfirm?.(editId, editName, node, () => {
          setEditId(undefined)
          setEditName('')
        })
      }
    },
    [editId, editName, onEditConfirm],
  )

  const formatTreeData = useCallback(
    (data: any) => {
      // console.log(data)
      for (const item of data) {
        // console.log(item)
        if (!item.label) {
          item.label = item.title
        }
        item.title = (
          <TreeTitle
            node={item}
            curKey={selectedKeys[0]}
            editId={editId}
            editName={editName}
            onEdit={onEdit}
            onDelete={onDelete}
            onChange={setEditName}
            onConfirm={onConfirm}
          />
        )
        if (item.children?.length > 0) {
          formatTreeData(item.children)
        }
      }
      return data
    },
    [editId, editName, onConfirm, onDelete, onEdit, selectedKeys],
  )

  const handleSelect = useCallback(
    (_e, item) => {
      const { node } = item
      if (!node) {
        return
      }
      if (editId) {
        return
      }
      // setSelectedKeys([node.key])
      onSelect?.(node)
    },
    [editId, onSelect],
  )
  // 新增
  // const handleAdd = useCallback(
  //   (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
  //     e.stopPropagation()
  //     if (editId) {
  //       message.info('请先完成当前新增或编辑操作')
  //       return
  //     }
  //     setEditId('add-item')
  //     setEditName('未命名')
  //     onAdd?.('add-item')
  //   },
  //   [editId, onAdd],
  // )

  return (
    <div className={cx(styles['left-layout-tree'])}>
      <div
        className={cx(styles.all, { [styles.active]: selectedKeys[0] === 'all' })}
        // onClick={() => handleSelect('all', { node: { key: 'all' } })}
      >
        <span>
          <Icon name="product" color="#4C4949" size={16} />
          {title}（{treeData.length}）
        </span>
        {/* <Icon type="add" onClick={handleAdd} /> */}
      </div>
      {!!treeData?.length && (
        <div className={styles.tree}>
          <Tree
            showLine={{ showLeafIcon: false }}
            switcherIcon={<CaretDownOutlined />}
            showIcon
            treeData={formatTreeData(treeData)}
            loadData={onLoadData}
            selectedKeys={selectedKeys}
            onSelect={handleSelect}
            expandedKeys={expandedKeys}
            onExpand={onExpand}
          />
        </div>
      )}
    </div>
  )
}
export default DeviceTree
