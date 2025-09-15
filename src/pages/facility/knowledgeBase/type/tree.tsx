/*
 * @Author: linqibin
 * @Date: 2023-01-11 16:10:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 15:22:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { KnowledgeBaseCategory } from '@/api/facility'
import { Button, Descriptions, Form, Icon, Modal } from '@/components'
import { useApi } from '@/hooks'
import { Dropdown, Input, Menu, Tree } from 'antd'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import { history } from 'umi'
import AddWorkOrderRepairType from './add'
import styles from './tree.module.less'
import { useNavigate } from 'react-router-dom'

type Config = {
  add?: boolean
  edit?: boolean
  detail?: boolean
  delete?: boolean
  auth?: boolean
}

const treeFilter = (tree: any[], func: (arg0: any) => any) => {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, func)
      return func(node) || (node.children && node.children.length)
    })
}

const TreeNode: React.FC<{
  config: Config
  item: KnowledgeBaseCategory.ResKnowledgeBaseCategoryTree
  onAction?: (key: string, item: KnowledgeBaseCategory.ResKnowledgeBaseCategoryTree) => void
}> = ({ item, onAction, config }) => {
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
              ...(config.add
                ? [
                    {
                      key: 'addSibilings',
                      label: '新增同级',
                      onClick: () => onAction?.('addSibilings', item),
                    },
                    {
                      key: 'addChild',
                      label: '新增下级',
                      onClick: () => onAction?.('addChild', item),
                    },
                  ]
                : []),
              ...(config.detail
                ? [
                    {
                      key: 'detail',
                      label: '详情',
                      onClick: () => onAction?.('detail', item),
                    },
                  ]
                : []),
              ...(config.edit
                ? [
                    {
                      key: 'edit',
                      label: '编辑',
                      onClick: () => onAction?.('edit', item),
                    },
                  ]
                : []),
              ...(config.delete
                ? [
                    {
                      key: 'delete',
                      label: '删除',
                      onClick: () => onAction?.('delete', item),
                    },
                  ]
                : []),
              ...(item.parentId === 0 && config.auth
                ? [
                    {
                      key: 'auth',
                      label: '权限配置',
                      onClick: () => onAction?.('auth', item),
                    },
                  ]
                : []),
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
  config: Config,
  onAction?: (key: string, item: KnowledgeBaseCategory.ResKnowledgeBaseCategoryTree) => void,
  parentName?: string,
  rootId?: number,
): any => {
  return data.map((item) => {
    const rid = !rootId && !item.parentId ? item.id : rootId
    return {
      ...item,
      key: item.id,
      parentName,
      rootId: rid,
      title: <TreeNode item={{ ...item, parentName }} onAction={onAction} config={config} />,
      children: buildTreeData(item.children || [], config, onAction, item.name, rid),
    }
  })
}

interface IP {
  onChange?: (value: number[], node?: any) => void
  onSuccess?: () => void
  repoType: `${KnowledgeBaseCategory.KnowledgeBaseRepoType}`
  config?: Config
}

const RepairTypeTree: React.FC<IP> = ({ onChange, onSuccess, repoType, config = {} }) => {
  const {
    KnowledgeBaseCategory: { useKnowledgeBaseCategoryApi },
  } = useApi('Facility')
  const {
    getKnowledgeBaseCategoryTree,
    knowledgeBaseCategoryTree,
    addKnowledgeBaseCategory,
    deleteKnowledgeBaseCategory,
    getKnowledgeBaseCategoryDetail,
    knowledgeBaseCategoryDetail,
  } = useKnowledgeBaseCategoryApi()

  const [searchKey, setSearchKey] = useState<string>()
  const [selectedKeys, setSelectedKeys] = useState<number[]>([])
  const [curNode, setCurNode] = useState<(typeof knowledgeBaseCategoryTree)[0]>()

  console.log(searchKey)

  const getTree = useCallback(() => {
    getKnowledgeBaseCategoryTree({
      repoType,
    })
  }, [getKnowledgeBaseCategoryTree, repoType])

  useEffect(() => {
    getTree()
  }, [getTree])

  const [showAdd, setShowAdd] = useState(false)
  const [id, setId] = useState<number>()
  const [parentId, setParentId] = useState<number>(0)
  const [form] = Form.useForm()

  const [initKeys, setInitKeys] = useState<boolean>(true)
  const [isSibilings, setIsSibilings] = useState<boolean>(false)

  const [showDetail, setShowDetail] = useState(false)

  const navigate = useNavigate()

  const [modal, contextHolder] = Modal.useModal()

  const onTreeNodeAction = useCallback(
    async (type: string, item: (typeof knowledgeBaseCategoryTree)[0]) => {
      console.log(type, item)
      switch (type) {
        case 'addSibilings':
          setShowAdd(true)
          setId(undefined)
          setParentId(item.parentId)
          setIsSibilings(true)
          form.setFieldsValue({ parentName: item.parentName })
          break
        case 'addChild':
          setShowAdd(true)
          setId(undefined)
          setParentId(item.id)
          setIsSibilings(false)
          form.setFieldsValue({ parentName: item.name })
          break
        case 'edit':
          setShowAdd(true)
          setId(item.id)
          setParentId(item.parentId)
          form.setFieldsValue({
            name: item.name,
            parentName: item.parentName,
            purposeDesc: item.purposeDesc,
          })
          break
        case 'delete':
          modal.confirm({
            title: `是否删除分类【${item.name}】？`,
            centered: true,
            onOk: () => {
              deleteKnowledgeBaseCategory({ id: item.id }, () => {
                setInitKeys(true)
                getTree()
              })
            },
          })
          break
        case 'detail':
          await getKnowledgeBaseCategoryDetail({ id: item.id })
          setShowDetail(true)
          break
        case 'auth':
          navigate(location.pathname + '/1?categoryId=' + item.id + '&categoryName=' + item.name)
          break
        default:
          break
      }
    },
    [deleteKnowledgeBaseCategory, form, getKnowledgeBaseCategoryDetail, getTree, modal, navigate],
  )

  const treeData = useMemo(() => {
    return buildTreeData(knowledgeBaseCategoryTree || [], config, onTreeNodeAction)
  }, [config, knowledgeBaseCategoryTree, onTreeNodeAction])

  useEffect(() => {
    if (initKeys && treeData.length) {
      setInitKeys(false)
      setSelectedKeys([treeData[0].key])
      setCurNode(treeData[0])
    }
  }, [initKeys, treeData])

  const onFinish = (values: any) => {
    addKnowledgeBaseCategory.run(
      {
        id,
        parentId,
        repoType,
        name: values.name,
        purposeDesc: values.purposeDesc,
      },
      () => {
        getTree()
        setShowAdd(false)
        onSuccess?.()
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
            className={styles.tree}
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
            style={{ margin: '40px auto' }}
            onClick={() => onTreeNodeAction('addSibilings', { parentId: 0 } as any)}
          >
            添加分类
          </Button>
        )}
      </div>
      <AddWorkOrderRepairType
        form={form}
        id={id}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
        sibilings={isSibilings}
        confirmLoading={addKnowledgeBaseCategory.loading}
      />
      <Modal
        open={showDetail}
        title="查看分类详情"
        footer={null}
        onCancel={() => setShowDetail(false)}
      >
        <Descriptions>
          <Descriptions.Item label="所属分类" span={24}>
            {knowledgeBaseCategoryDetail?.parentName || '--'}
          </Descriptions.Item>
          <Descriptions.Item label="分类名称" span={24}>
            {knowledgeBaseCategoryDetail?.name || '--'}
          </Descriptions.Item>
          <Descriptions.Item label="用途说明" span={24}>
            {knowledgeBaseCategoryDetail?.purposeDesc || '--'}
          </Descriptions.Item>
        </Descriptions>
      </Modal>
      {contextHolder}
    </>
  )
}
export default RepairTypeTree
