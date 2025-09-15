/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-26 10:31:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Modal } from '@/components'
import { message, Tree } from 'antd'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ClassifyForm from './classify'
import { useApi } from '@/hooks'
import cx from 'classnames'
import styles from './tree.module.less'

export type NodeType = {
  id: number
  typeName: string
  parentId?: number
  sort?: number
}

interface IP {
  onSelect?: (data: NodeType, opt: OptionsType[]) => void
}

const ClassifyTree: React.FC<IP> = ({ onSelect }) => {
  const {
    Release: { useMediaTypeApi },
  } = useApi('Integration')
  const {
    fetchMediaTypeTree,
    mediaTypeTree,
    dispatchAddMediaType,
    dispatchEditMediaType,
    dispatchDeleteMediaType,
  } = useMediaTypeApi()

  useEffect(() => {
    fetchMediaTypeTree()
  }, [fetchMediaTypeTree])

  const [expandKeys, setExpandKeys] = useState<React.Key[]>([])
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [curNode, setCurNode] = useState<NodeType | null>(null)
  const handleSelect = (ids: any, info: any) => {
    if (!ids.length) {
      return
    }
    setSelectedKeys(ids)
    const { node } = info
    const cur = {
      id: node.key,
      typeName: node.title,
      parentId: node.parentId,
      sort: node.sort,
    }
    console.log(info)
    // let opt: OptionsType[] = []
    const opt = [
      {
        label: node.title,
        value: node.key,
      },
      ...node.children.map((item: any) => ({
        label: item.title,
        value: item.key,
      })),
    ]
    setCurNode(cur)
    onSelect?.(cur, opt)
  }

  const init = useCallback(() => {
    const cur = {
      typeName: '',
      id: -1,
      sort: -1,
      parentId: -1,
    }
    setSelectedKeys([])
    setCurNode(cur)
    const opt = mediaTypeTree.map((item) => ({
      label: item.title,
      value: item.key,
    }))
    // .flat()

    console.log(mediaTypeTree)
    onSelect?.(cur, opt)
  }, [mediaTypeTree, onSelect])

  useEffect(() => {
    if (!mediaTypeTree.length || selectedKeys.length) {
      return
    }
    init()
  }, [init, mediaTypeTree.length, selectedKeys.length])

  const [form] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [operate, setOperate] = useState('add')

  const handleAdd = () => {
    setShowAdd(true)
    setOperate('add')
  }
  const handleEdit = () => {
    if (!selectedKeys.length) {
      message.info('请选择分类')
      return
    }
    setShowAdd(true)
    setOperate('edit')
    form.setFieldsValue(curNode)
  }
  const handleDelete = () => {
    if (!curNode) {
      message.info('请选择分类')
      return
    }
    Modal.confirm({
      title: '您是否确定删除该分类?',
      className: 'confirm-modal',
      onOk: () => {
        dispatchDeleteMediaType(
          {
            ids: `${curNode.id}`,
          },
          () => {
            fetchMediaTypeTree()
            init()
          },
        )
      },
    })
  }

  const parentOpt = useMemo(() => {
    return mediaTypeTree.map((item) => ({
      label: item.title,
      value: item.key,
    }))
  }, [mediaTypeTree])

  const onFinish = (values: any) => {
    console.log(values)
    const dispatch = operate === 'add' ? dispatchAddMediaType : dispatchEditMediaType
    dispatch(
      {
        ...values,
        id: operate === 'add' ? undefined : curNode?.id,
      },
      () => {
        setShowAdd(false)
        if (values.parentId) {
          setExpandKeys((keys) => {
            if (keys.includes(values.parentId)) {
              return keys
            }
            return [...keys, values.parentId]
          })
        }
        setTimeout(() => {
          fetchMediaTypeTree()
        }, 300)
      },
    )
  }

  return (
    <div>
      <h3 className={styles.title}>
        <span className={cx(styles.all, { [styles.active]: curNode?.id === -1 })} onClick={init}>
          节目分类
        </span>
        <div className={styles.tool}>
          <Icon name="roundadd" color="#2878ff" size={14} onClick={handleAdd} />
          <Icon name="edit" color="#2878ff" size={14} onClick={handleEdit} />
          <Icon name="delete" color="#2878ff" size={14} onClick={handleDelete} />
        </div>
      </h3>
      <Tree
        className={styles.tree}
        treeData={mediaTypeTree}
        selectedKeys={selectedKeys}
        onSelect={handleSelect}
        onExpand={setExpandKeys}
        expandedKeys={expandKeys}
      />
      <ClassifyForm
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        operate={operate}
        parentOpt={parentOpt}
        onFinish={onFinish}
      />
    </div>
  )
}
export default ClassifyTree
