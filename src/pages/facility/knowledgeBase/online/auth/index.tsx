/*
 * @Author: linqibin
 * @Date: 2023-08-09 14:35:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 11:29:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Modal } from '@/components'
import Layout from '@/layouts/detail'
import { Checkbox, Col, Dropdown, Input, Menu, Row, Tag } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import type { CheckedList } from '@/pages/facility/components/PersonSelect'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import styles from './index.module.less'
import { useApi, useLocation } from '@/hooks'
import cx from 'classnames'

const OPTIONS = [
  {
    label: '新增',
    value: 'ADD',
  },
  {
    label: '删除',
    value: 'DEL',
  },
  {
    label: '编辑',
    value: 'EDIT',
  },
  {
    label: '查看',
    value: 'VIEW',
  },
  {
    label: '下载',
    value: 'DL',
  },
]

const AuthConfig: React.FC = () => {
  const { query } = useLocation()

  const {
    KnowledgeBaseOnline: { useKnowledgeBaseOnlineAuthApi },
  } = useApi('Facility')
  const {
    knowledgeBaseCategoryUserGroup,
    getKnowledgeBaseCategoryUserGroup,
    addKnowledgeBaseCategoryUserGroup,
    deleteKnowledgeBaseCategoryUserGroup,
    getKnowledgeBaseUserGroupUser,
    userGroupUserList,
    setKnowledgeBaseUserGroupAuth,
  } = useKnowledgeBaseOnlineAuthApi()

  const queryUserGroup = useCallback(() => {
    getKnowledgeBaseCategoryUserGroup({
      catagoryId: query.categoryId,
    })
  }, [getKnowledgeBaseCategoryUserGroup, query.categoryId])

  useEffect(() => {
    queryUserGroup()
  }, [queryUserGroup])

  const [curId, setCurId] = useState<number>()

  const [initKeys, setInitKeys] = useState<boolean>(true)

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)
  const [checkedKeys, setCheckedKeys] = useState<string[]>([])

  const [showPerson, setShowPerson] = useState(false)

  const [selectedPerson, setSelectedPerson] = useState<CheckedList[]>([])

  useEffect(() => {
    if (initKeys && knowledgeBaseCategoryUserGroup.length) {
      setInitKeys(false)
      setCurId(knowledgeBaseCategoryUserGroup[0].id)
      setCheckedKeys(knowledgeBaseCategoryUserGroup[0].functionCodes?.split(',') || [])
    }
  }, [initKeys, knowledgeBaseCategoryUserGroup])

  useEffect(() => {
    if (curId) {
      getKnowledgeBaseUserGroupUser({
        userGroupId: curId,
      })
    }
  }, [curId, getKnowledgeBaseUserGroupUser])

  const [form] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState<number>()

  const onFinish = (value: any) => {
    console.log(value)
    addKnowledgeBaseCategoryUserGroup.run(
      {
        ...value,
        id: editId,
        catagoryId: query.categoryId,
      },
      () => {
        queryUserGroup()
        setVisible(false)
      },
    )
  }

  const onAdd = () => {
    setEditId(undefined)
    setVisible(true)
    form.resetFields()
  }

  const onEdit = (e: any, item: (typeof knowledgeBaseCategoryUserGroup)[0]) => {
    e.domEvent.stopPropagation()
    setEditId(item.id)
    setVisible(true)
    form.setFieldsValue({
      name: item.name,
    })
  }

  const onDelete = (e: any, item: (typeof knowledgeBaseCategoryUserGroup)[0]) => {
    e.domEvent.stopPropagation()
    Modal.confirm({
      title: `确定删除用户组【${item.name}】吗？`,
      onOk: () => {
        deleteKnowledgeBaseCategoryUserGroup(
          {
            id: item.id,
          },
          () => {
            setInitKeys(true)
            queryUserGroup()
          },
        )
      },
    })
  }

  useEffect(() => {
    setSelectedPerson(
      userGroupUserList.map((item) => ({
        key: `${item.userType === 1 ? 'role' : 'employee'}_${item.userId}`,
        id: item.userId,
        name: item.userName,
        type: item.userType === 1 ? 'role' : 'employee',
        _id: item.id,
      })),
    )
  }, [userGroupUserList])

  const onDeletePerson = (key: string) => {
    console.log(key, selectedPerson)

    setSelectedPerson((prev) => prev.filter((item) => item.key !== key))
  }

  const onSelectPeron = (value: CheckedList[]) => {
    setSelectedPerson(value)
    setShowPerson(false)
  }

  const onCheckAllChange = useCallback(({ target }) => {
    const { checked } = target
    // setIndeterminate(false)
    // setCheckAll(checked)
    if (checked) {
      setCheckedKeys(OPTIONS.map((item) => item.value))
    } else {
      setCheckedKeys([])
    }
  }, [])

  useEffect(() => {
    setCheckAll(checkedKeys.length === OPTIONS.length)
    setIndeterminate(!!checkedKeys.length && checkedKeys.length < OPTIONS.length)
  }, [checkedKeys])

  const onChangeUserGroup = (item: (typeof knowledgeBaseCategoryUserGroup)[0]) => {
    setCurId(item.id)
    setCheckedKeys(item.functionCodes?.split(',') || [])
  }

  const onSubmit = () => {
    if (!curId) {
      return
    }
    const userList = selectedPerson.map((item) => ({
      userId: item.id,
      userType: item.type === 'employee' ? 0 : 1,
      userName: item.name,
      id: item._id === 0 ? undefined : item._id,
    }))

    setKnowledgeBaseUserGroupAuth.run(
      {
        id: curId,
        functionCodes: checkedKeys.join(','),
        userList,
      },
      () => {
        queryUserGroup()
      },
    )
  }

  return (
    <Layout
      title="授权配置"
      mode="submit"
      cancelText="返回"
      contentStyle={{
        paddingTop: 0,
      }}
      onSubmit={onSubmit}
      confirmLoading={setKnowledgeBaseUserGroupAuth.loading}
    >
      <div className={styles.main}>
        <div className={styles.left}>
          <h3 className={styles.title}>
            用户组
            <Icon name="add" color="#4f7aff" onClick={onAdd} />
          </h3>
          <ul className={styles.list}>
            {knowledgeBaseCategoryUserGroup.map((item) => (
              <li
                key={item.id}
                onClick={() => onChangeUserGroup(item)}
                className={cx(styles.item, { [styles.active]: curId === item.id })}
              >
                <span>{item.name}</span>
                <Dropdown
                  trigger={['click', 'hover']}
                  dropdownRender={() => (
                    <Menu
                      items={[
                        {
                          key: 'edit',
                          label: '编辑',
                          onClick: (e) => onEdit(e, item),
                        },
                        {
                          key: 'delete',
                          label: '删除',
                          onClick: (e) => onDelete(e, item),
                        },
                      ]}
                    />
                  )}
                >
                  <div className={styles.actions}>
                    <Icon name="more" color="#4f7aff" />
                  </div>
                </Dropdown>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.right}>
          <div className={styles.title}>
            用户组成员（{selectedPerson.length}）<a onClick={() => setShowPerson(true)}>添加成员</a>
          </div>
          {selectedPerson.length > 0 && (
            <div className={styles['person-list']}>
              {selectedPerson.map((item) => (
                <Tag
                  key={item.key}
                  closable
                  onClose={() => onDeletePerson(item.key)}
                  style={{ marginBottom: 6 }}
                >
                  {item.name}
                </Tag>
              ))}
            </div>
          )}
          <div className={styles.title}>计划指定人可见</div>
          <Row className={styles.thead}>
            <Col span={4}>
              <span className={styles.required}>操作对象</span>
            </Col>

            <Col span={18}>
              <span className={styles.required}>权限</span>
            </Col>
            <Col span={2}>全选</Col>
          </Row>
          <Row className={styles.tbody} style={{ width: '100%' }}>
            <Row className={styles.tr}>
              <Col span={4} className={styles.td}>
                {query.categoryName}
              </Col>
              <Col span={18} className={styles.td}>
                <Checkbox.Group
                  value={checkedKeys}
                  onChange={setCheckedKeys as any}
                  style={{ width: '100%' }}
                >
                  <Row justify="space-between">
                    {OPTIONS.map((item) => (
                      <Col span={4} key={item.value}>
                        <Checkbox value={item.value}>{item.label}</Checkbox>
                      </Col>
                    ))}
                  </Row>
                </Checkbox.Group>
              </Col>
              <Col span={2} className={styles.td}>
                <Checkbox
                  indeterminate={indeterminate}
                  checked={checkAll}
                  onChange={onCheckAllChange}
                />
              </Col>
            </Row>
          </Row>
        </div>
      </div>
      <PersonSelect
        forceRender={false}
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onSelectPeron}
        selectedList={selectedPerson}
        userIdFileName="userId"
      />
      <Modal
        open={visible}
        title={(editId ? '编辑' : '新增') + '用户组'}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={addKnowledgeBaseCategoryUserGroup.loading}
      >
        <Form
          form={form}
          layoutMode="vertical"
          layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
          onFinish={onFinish}
        >
          <Form.Item label="用户组名称" name="name" rules={[{ required: true }]}>
            <Input maxLength={20} showCount />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  )
}
export default AuthConfig
