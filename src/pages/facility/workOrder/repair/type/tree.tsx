/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 11:24:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResRepairTypeTree } from '@/api/facility/workOrder/repair'
import { Button, Form, Icon, Modal } from '@/components'
import { useApi } from '@/hooks'
import { Dropdown, Input, Menu, Tree } from 'antd'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import AddWorkOrderRepairType from './add'
import cx from 'classnames'
import styles from './tree.module.less'

const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}

const TreeNode: React.FC<{
  item: ResRepairTypeTree
  onAction?: (key: string, item: ResRepairTypeTree) => void
}> = ({ item, onAction }) => {
  return (
    <div className={styles['tree-node']}>
      <span className={styles['tree-node-title']} title={item.name}>
        {item.name}
      </span>
      <Dropdown
        trigger={['click', 'hover']}
        dropdownRender={() => (
          <Menu
            items={[
              {
                key: 'activate',
                label: item.enableStatus === 0 ? '启用' : '取消启用',
                onClick: () => onAction?.('activate', item),
              },
              {
                key: 'addSibilings',
                label: '添加同级项',
                onClick: () => onAction?.('addSibilings', item),
              },
              {
                key: 'addChild',
                label: '添加子项',
                onClick: () => onAction?.('addChild', item),
              },
              {
                key: 'edit',
                label: '编辑',
                onClick: () => onAction?.('edit', item),
              },
              {
                key: 'delete',
                label: '删除',
                onClick: () => onAction?.('delete', item),
              },
            ]}
          />
        )}
      >
        <div className={styles.actions}>
          <Icon name="more" color="#4f7aff" />
        </div>
      </Dropdown>
    </div>
  )
}

const buildTreeData = (
  data: any[],
  onAction?: (key: string, item: ResRepairTypeTree) => void,
): any => {
  return data.map((item) => {
    return {
      ...item,
      title: <TreeNode item={item} onAction={onAction} />,
      children: buildTreeData(item.children || [], onAction),
    }
  })
}

interface IP {
  onChange?: (value: number[], node?: any) => void
  onSuccess?: (node: any) => void
}

const RepairTypeTree: React.FC<IP> = ({ onChange, onSuccess }) => {
  const {
    WorkOrderRepair: { useRepairTypeApi },
  } = useApi('Facility')
  const {
    getRepairTypeTree,
    repairTypeTree,
    addRepairType,
    editRepairType,
    deleteRepairType,
    enableRepairType,
  } = useRepairTypeApi()

  const [searchKey, setSearchKey] = useState<string>()
  const [selectedKeys, setSelectedKeys] = useState<number[]>([])
  const [curNode, setCurNode] = useState<(typeof repairTypeTree)[0]>()

  console.log(searchKey)

  useEffect(() => {
    getRepairTypeTree()
  }, [getRepairTypeTree])

  const [showAdd, setShowAdd] = useState(false)
  const [id, setId] = useState<number>()
  const [parentId, setParentId] = useState<number>()
  const [form] = Form.useForm()

  const [initKeys, setInitKeys] = useState<boolean>(true)

  const [modal, contextHolder] = Modal.useModal()

  const onTreeNodeAction = useCallback(
    (type: string, item: (typeof repairTypeTree)[0]) => {
      console.log(type, item)
      switch (type) {
        case 'activate':
          modal.confirm({
            title: `是否${item.enableStatus === 0 ? '' : '取消'}启用分类【${item.title}】？`,
            centered: true,
            onOk: () => {
              enableRepairType(
                {
                  id: item.id,
                  enableStatus: item.enableStatus === 0 ? 1 : 0,
                },
                () => {
                  getRepairTypeTree()
                },
              )
            },
          })
          break
        case 'addSibilings':
          setShowAdd(true)
          setId(undefined)
          setParentId(item.parentId)
          form.setFieldsValue({ parentName: item.parentName })
          break
        case 'addChild':
          setShowAdd(true)
          setId(undefined)
          setParentId(item.id)
          form.setFieldsValue({ parentName: item.name })
          break
        case 'edit':
          setShowAdd(true)
          setId(item.id)
          setCurNode(item)
          setParentId(item.parentId)
          form.setFieldsValue({
            name: item.name,
            sort: item.sort,
            parentName: item.parentName,
            cost: item.cost,
            manHour: item.manHour,
          })
          break
        case 'delete':
          modal.confirm({
            title: `是否删除分类【${item.title}】？`,
            centered: true,
            onOk: () => {
              deleteRepairType({ id: item.id }, () => {
                setInitKeys(true)
                getRepairTypeTree()
              })
            },
          })
          break
        default:
          break
      }
    },
    [deleteRepairType, enableRepairType, form, getRepairTypeTree, modal],
  )

  const treeData = useMemo(() => {
    return buildTreeData(repairTypeTree || [], onTreeNodeAction)
  }, [repairTypeTree, onTreeNodeAction])

  useEffect(() => {
    if (initKeys && treeData.length) {
      setInitKeys(false)
      setSelectedKeys([treeData[0].key])
      setCurNode(treeData[0])
    }
  }, [initKeys, treeData])

  const onFinish = (values: any) => {
    if (id) {
      editRepairType({ id, ...values }, () => {
        getRepairTypeTree()
        setShowAdd(false)
        onChange?.([id], curNode)
        onSuccess?.({
          id,
          ...values,
        })
      })
      return
    }
    addRepairType(
      {
        parentId,
        name: values.name,
        manHour: values.manHour,
        cost: values.cost,
        sort: values.sort,
      },
      () => {
        getRepairTypeTree()
        setShowAdd(false)
        onSuccess?.({
          parentId,
          ...values,
        })
      },
    )
  }

  useEffect(() => {
    onChange?.(selectedKeys, curNode)
  }, [curNode, onChange, selectedKeys])

  const tree = useMemo(() => {
    if (!searchKey) {
      return treeData
    }
    return treeFilter(treeData, (node) => {
      return node.name.includes(searchKey)
    })
  }, [searchKey, treeData])

  return (
    <>
      <div className={styles['tree-container']}>
        <div className={styles.search}>
          {/* <h3 className={styles.title}>设备资产分类</h3> */}
          {/* <ProjectSelect onChange={onProjectChange} /> */}
          <Input.Search style={{ width: '100%' }} onSearch={setSearchKey} />
        </div>
        {treeData.length > 0 ? (
          <Tree
            className={cx(styles.tree, 'tree-custom-selected')}
            treeData={tree as any[]}
            selectedKeys={selectedKeys}
            defaultExpandAll
            onSelect={(keys, info) => {
              if (keys.length > 0) {
                // @ts-ignore
                setCurNode(info.node)
                setSelectedKeys(keys as number[])
              }
            }}
          />
        ) : (
          <Button
            type="primary"
            icon="add"
            onClick={() => onTreeNodeAction('addSibilings', {})}
            style={{ margin: '40px auto' }}
          >
            新增分类
          </Button>
        )}
      </div>
      <AddWorkOrderRepairType
        form={form}
        id={id}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
      />
      {contextHolder}
    </>
  )
}
export default RepairTypeTree
