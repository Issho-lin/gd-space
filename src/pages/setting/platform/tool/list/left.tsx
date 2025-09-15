/*
 * @Author: liuyue
 * @Date: 2024-12-03 09:19:30
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 17:17:02
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { FuncButton, Icon, Form } from '@components'
import styles from './left.module.less'
import { useApi } from '@hooks'
import { useCallback, useEffect, useState } from 'react'
import type { TreeProps } from 'antd'
import { Empty, Input, Modal, Tabs, Tree } from 'antd'
import ProjectSelect from './project'
import modal from 'antd/es/modal'

interface IProps {
  value?: any[]
  onChange?: (v: any[]) => void
  currentTab?: string
  setCurrentTab?: (v: string) => void
  projectId?: number
  setProjectId: (v: number) => void
}

const Left: React.FC<IProps> = ({
  value,
  onChange,
  currentTab,
  setCurrentTab,
  projectId,
  setProjectId,
}) => {
  const { useGroupAPi } = useApi('Tool')
  const {
    groupList,
    fetchGroupList,
    dispatchAddOrUpdateGroup,
    dispatchDeleteGroup,
    fetchAllProductSubCategoryWithRecord,
    productSubCategoryList,
  } = useGroupAPi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchAllProductSubCategoryWithRecord({
      projectId,
    })
  }, [fetchAllProductSubCategoryWithRecord, projectId])

  const onChangeProject = useCallback(
    (opt: OptionsType) => {
      setProjectId(opt.value)
    },
    [setProjectId],
  )

  const [form] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState<number>()
  const [editName, setEditName] = useState<string>('')
  const [active, setActive] = useState<number>()
  const [isAdd, setIsAdd] = useState(false)
  const [isGroup, setIsGroup] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState<any[]>([])

  const fetchList = useCallback(() => {
    if (!projectId) {
      return
    }
    fetchGroupList({
      projectId,
    })
  }, [projectId, fetchGroupList])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAdd = () => {
    setVisible(true)
    form.resetFields()
    setIsAdd(true)
  }

  useEffect(() => {
    //初始值
    if (currentTab === 'group') {
      setEditId(groupList?.[0]?.id)
      setEditName(groupList?.[0]?.name)
      setIsGroup(true)
      onChange?.(groupList?.[0]?.children)
      setSelectedKeys([groupList?.[0]?.key])
    } else {
      onChange?.(productSubCategoryList?.[0]?.children)
      setSelectedKeys([productSubCategoryList?.[0]?.key])
    }
  }, [currentTab, groupList, onChange, productSubCategoryList])

  const onSelect: TreeProps['onSelect'] = (_selectedKeys, info: any) => {
    console.log(_selectedKeys, '_selectedKeys')

    setSelectedKeys(_selectedKeys)
    if (info?.node?.children) {
      setEditId(info?.node?.id)
      setEditName(info?.node?.name)
      setIsGroup(true)
      onChange?.(info?.node?.children)
    } else {
      setIsGroup(false)
      onChange?.([info?.node])
    }
  }

  const handleDelete = (item: (typeof groupList)[0]) => {
    modal.confirm({
      title: `确定删除${item.name}？`,
      centered: true,
      onOk: async () => {
        return await dispatchDeleteGroup({ id: item.id }, () => {
          fetchList()
          if (active === item.id) {
            const cur = groupList.find((s) => s.id !== item.id)
            setActive(cur?.id)
          }
        })
      },
    })
  }

  const onFinish = (values: any) => {
    dispatchAddOrUpdateGroup(
      {
        ...values,
        projectId,
        id: isAdd ? undefined : editId,
      },
      () => {
        setVisible(false)
        fetchList()
      },
    )
  }

  return (
    <div className={styles.tool_left}>
      <ProjectSelect onChange={onChangeProject} />

      <Tabs activeKey={currentTab} onChange={setCurrentTab} className={'Tabs'}>
        <Tabs.TabPane key="group" tab={'按类别分组'}>
          <div className={styles.buts}>
            <FuncButton
              code={isGroup ? ['add', 'edit', 'delete'] : ['add']}
              showCount={3}
              render={{
                add: (
                  <div className={styles.tool}>
                    <Icon name="roundadd" color="#2878ff" size={15} onClick={handleAdd} />
                  </div>
                ),
                edit: (
                  <Icon
                    name="edit2"
                    onClick={(e) => {
                      e.stopPropagation()
                      setVisible(true)
                      form.setFieldsValue({
                        name: editName,
                      })
                      setIsAdd(false)
                    }}
                    color="#2878ff"
                  />
                ),
                delete: (
                  <Icon
                    name="delete"
                    color="#2878ff"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete({
                        id: editId,
                        name: editName,
                      })
                    }}
                  />
                ),
              }}
            />
          </div>

          <div className={styles.list}>
            {groupList.length > 0 ? (
              <Tree
                onSelect={onSelect}
                treeData={groupList}
                selectedKeys={selectedKeys}
                defaultExpandAll={true}
              />
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            )}
          </div>
        </Tabs.TabPane>
        <Tabs.TabPane key="product" tab={'按产品类型分组'}>
          {productSubCategoryList && productSubCategoryList?.length > 0 ? (
            <Tree
              onSelect={onSelect}
              treeData={productSubCategoryList}
              selectedKeys={selectedKeys}
              defaultExpandAll={true}
            />
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )}
        </Tabs.TabPane>
      </Tabs>

      <Modal
        title="新增类别"
        open={visible}
        onCancel={() => {
          setVisible(false)
          setIsAdd(false)
        }}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          width={460}
          onFinish={onFinish}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        >
          <Form.Item name="name" label="类别名称" rules={[{ required: true }]}>
            <Input placeholder="请输入类别名称" maxLength={50} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
export default Left
