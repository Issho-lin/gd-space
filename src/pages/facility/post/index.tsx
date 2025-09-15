/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 14:24:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table, Modal, Form, Select, FuncButton } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from './filter'
import { Input, TreeSelect } from 'antd'
import PostManage from './manage'
import Main from '@/layouts/main'

const PostPage: React.FC = () => {
  const {
    Post: { usePostManageApi },
  } = useApi('Facility')
  const { total, postPage, fetchPostPage, postLevelOptions, fetchPostLevel, addOrUpdataPost } =
    usePostManageApi()

  const { useRoleApi } = useApi('Role')
  const { fetchRoleAuthRes, fetchRoleAuthProject, authOrg, authProj } = useRoleApi()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchPostPage.run({ ...page, ...filters })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page])

  useEffect(() => {
    fetchPostLevel()
  }, [fetchPostLevel])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [addVisible, setAddVisible] = useState(false)
  const [addForm] = Form.useForm()
  const [editId, setEditId] = useState<number>()
  const [postLevelName, setPostLevelName] = useState<string>()
  const [postLevel, setPostLevel] = useState<number>()
  const [isInput, setIsInput] = useState(false)

  const [postManageVisible, setPostManageVisible] = useState(false)
  const [postId, setPostId] = useState()
  const [postName, setPostName] = useState()

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        setAddVisible(true)
        setEditId(record.id)
        setPostLevel(record.postLevel)
        setIsInput(true)
        addForm.setFieldsValue({
          postName: record.postName,
          postLevelName: record.postLevelName,
          projects: record.projects?.map((item: any) => ({
            label: item.projectName,
            value: item.projectId,
          })),
          orgs: record.orgs?.map((item: any) => ({
            label: item.orgName,
            value: item.orgId,
          })),
        })
        return
      }
      if (type === 'manageUser') {
        setPostManageVisible(true)
        setPostId(record.id)
        setPostName(record.postName)
        return
      }
    },
    [addForm],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'manageUser'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })

  const postLevelChange = useCallback(
    (_values, opt) => {
      setPostLevelName(opt.label)
      setPostLevel(opt.value)
      addForm.setFieldsValue({ postLevelName: opt.value })
    },
    [addForm],
  )

  const onAddCancel = useCallback(() => {
    setAddVisible(false)
    setIsInput(false)
    addForm.resetFields()
    setEditId(undefined)
    setPostLevelName(undefined)
    setPostLevel(undefined)
  }, [addForm])

  const onAddFinish = useCallback(
    (values) => {
      console.log(values)
      const params = {
        postName: values.postName,
        postLevelName: isInput ? values.postLevelName : postLevelName,
        postLevel: !editId && isInput ? undefined : postLevel,
        id: editId,
        orgs: values.orgs?.map((item: any) => ({
          orgId: item.value,
          orgName: item.label,
        })),
        projects: values.projects?.map((item: any) => ({
          projectId: item.value,
          projectName: item.label,
        })),
      }
      addOrUpdataPost.run(params, () => {
        onAddCancel()
        setPage({ pageNum: 1 })
        filterForm.resetFields()
      })
    },
    [addOrUpdataPost, editId, filterForm, isInput, onAddCancel, postLevel, postLevelName, setPage],
  )

  useEffect(() => {
    if (addVisible) {
      fetchRoleAuthRes()
    }
  }, [addVisible, fetchRoleAuthRes])

  const handleOrgTreeSelect = useCallback(
    (keys) => {
      if (Array.isArray(keys) && keys.length > 0) {
        fetchRoleAuthProject({
          orgIds: keys.map((item: any) => item.value),
        })
      }
    },
    [fetchRoleAuthProject],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => {
              setAddVisible(true)
              fetchPostLevel()
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={postPage}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={fetchPostPage.loading}
      />

      <Modal
        open={addVisible}
        title={editId ? '编辑岗位' : '新增岗位'}
        width={500}
        onCancel={onAddCancel}
        onOk={() => addForm.submit()}
        confirmLoading={addOrUpdataPost.loading}
      >
        <Form form={addForm} onFinish={onAddFinish}>
          {!editId && (
            <Form.Item
              name="postLevelName"
              label="岗位层级"
              rules={[{ required: true, message: !isInput ? '请选择岗位层级' : '请输入岗位层级' }]}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {!isInput && (
                  <Select
                    options={postLevelOptions}
                    placeholder="选择岗位层级"
                    style={{ width: 220 }}
                    onChange={postLevelChange}
                  />
                )}
                {isInput && (
                  <Input placeholder="请输入岗位层级" style={{ width: 220 }} maxLength={30} />
                )}
                <div
                  onClick={() => {
                    setIsInput((p) => !p)
                    addForm.setFieldsValue({ postLevelName: undefined })
                  }}
                  style={{ marginLeft: '10px', color: '#90B4EB', cursor: 'pointer' }}
                >
                  {!isInput ? '自定义输入' : '下拉选择'}
                </div>
              </div>
            </Form.Item>
          )}

          {editId && (
            <Form.Item name="postLevelName" label="岗位层级" rules={[{ required: true }]}>
              <Input placeholder="请输入岗位层级" style={{ width: 220 }} disabled maxLength={30} />
            </Form.Item>
          )}

          <Form.Item name="postName" label="岗位角色" rules={[{ required: true }]}>
            <Input placeholder="请输入岗位角色" style={{ width: 220 }} maxLength={30} />
          </Form.Item>
          <Form.Item name="orgs" label="授权机构" rules={[{ required: true }]}>
            <TreeSelect
              treeData={authOrg}
              placeholder="请选择授权机构"
              treeCheckable
              style={{ width: 220 }}
              maxTagCount={1}
              labelInValue
              showCheckedStrategy={TreeSelect.SHOW_PARENT}
              onChange={handleOrgTreeSelect}
              popupMatchSelectWidth={false}
            />
          </Form.Item>
          <Form.Item
            label="授权项目"
            name="projects"
            rules={[{ required: true, message: '请选择授权项目' }]}
          >
            <TreeSelect
              treeData={authProj}
              placeholder="请选择授权项目"
              style={{ width: 220 }}
              maxTagCount={1}
              treeCheckable
              labelInValue
            />
          </Form.Item>
        </Form>
      </Modal>
      <PostManage
        visible={postManageVisible}
        onCancel={() => {
          setPostManageVisible(false)
          setPostId(undefined)
          setPostName(undefined)
        }}
        id={postId}
        name={postName}
        onSuccess={() => {
          fetchPostPage.run({ ...page, ...filters })
        }}
      />
    </Main>
  )
}
export default PostPage
