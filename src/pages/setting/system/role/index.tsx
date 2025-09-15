/*
 * @Author: linqibin
 * @Date: 2021-11-29 18:33:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-27 09:27:30
 * @Description: 角色配置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useEffect, useCallback } from 'react'
import {
  Button,
  Table,
  Form,
  TreeWithOutParentAndChild,
  Query,
  FuncButton,
  Modal,
  NewTitle,
} from '@/components'
import AuthMenuTree from './menu'
import { useApi, useColumn, useResize } from '@/hooks'
import { Input, TreeSelect } from 'antd'
import { _columns } from './const'
import styles from './index.module.less'
import Main from '@/layouts/main'
import { useNavigate } from 'react-router-dom'

const Role: React.FC = () => {
  const [size] = useResize()
  const { useRoleApi } = useApi('Role')
  const {
    fetchRoleList,
    roleList,
    total,
    // fetchRoleAuthRes,
    fetchRoleAuthProject,
    authOrg,
    authRes,
    authProj,
    dispatchAddOrUpdateRole,
    dispatchDeleteRole,
    loading,
    confirmLoading,
  } = useRoleApi()
  const [showModal, setShowModal] = useState(false)
  const [roleId, setRoleId] = useState()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [checkedRes, setCheckedRes] = useState<any>([])
  const [filters, setFilters] = useState({})
  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()

  const fetchList = useCallback(() => {
    fetchRoleList({
      ...page,
      ...filters,
    })
  }, [fetchRoleList, filters, page])

  const navigate = useNavigate()

  const handleAdd = useCallback(() => {
    // setShowModal(true)
    // fetchRoleAuthRes()
    // setCheckedRes([])
    navigate(location.pathname + '/0')
  }, [navigate])

  const handleAuth = useCallback(
    (record) => {
      navigate(location.pathname + '/' + record.roleId, { state: record })
      // setRoleId(record.roleId)
      // const res = await fetchRoleAuthRes({
      //   roleId: record.roleId,
      // })
      // console.log(res)

      // setShowModal(true)
      // setCheckedRes(res?.resIds)

      // form.setFieldsValue({
      //   roleName: record.roleName,
      //   remarks: record.remarks,
      //   organIds: res?.organIds,
      //   resIds: res?.resIds,
      // })
      // if (res && Array.isArray(res.organIds) && res.organIds.length > 0) {
      //   const projects = await fetchRoleAuthProject({
      //     roleId: record.roleId,
      //     orgIds: res?.organIds.map((item) => item.value),
      //   })
      //   form.setFieldsValue({
      //     projectIds: projects?.projectIds,
      //   })
      // }
    },
    [navigate],
  )

  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteRole(
        {
          roleId: record.roleId,
        },
        () => {
          if (roleList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [dispatchDeleteRole, page.pageNum, roleList.length],
  )

  const handleTableAction = useCallback(
    (type: string, record: any) => {
      switch (type) {
        case 'auth':
          handleAuth(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleAuth],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['auth', 'delete'],
    width: size > 1800 ? 40 : size < 1400 ? 70 : 55,
    onClick: handleTableAction,
    fixed: 'right',
    ellipsis: true,
  })

  const onFinish = useCallback(
    (values) => {
      console.log(values, form.getFieldValue('resIds'))
      dispatchAddOrUpdateRole(
        {
          ...values,
          roleId,
          organIds: values.organIds.map((item: { value: number }) => item.value),
        },
        () => {
          setShowModal(false)
          fetchList()
        },
      )
    },
    [dispatchAddOrUpdateRole, fetchList, form, roleId],
  )

  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])

  const handleOrgTreeSelect = useCallback(
    async (keys) => {
      if (Array.isArray(keys) && keys.length > 0) {
        const res = await fetchRoleAuthProject({
          orgIds: keys.map((item: any) => item.value),
          roleId,
        })
        form.setFieldsValue({
          projectIds: res?.projectIds,
        })
      } else {
        form.setFieldsValue({
          projectIds: [],
        })
      }
    },
    [fetchRoleAuthProject, roleId, form],
  )

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setRoleId(undefined)
    }
  }, [showModal, form])
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleAdd} />}>
        <Form form={filterForm} layoutMode="inline" width="100%">
          <Form.Item name="roleName">
            <Query placeholder="请输入角色名称" />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onFilterFinish}>
            查询
          </Button>
        </Form>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={roleList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        // scrollX={1000}
        loading={loading}
      />
      <Modal
        open={showModal}
        title={`${!roleId ? '新增' : '授权'}角色`}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        width={650}
        confirmLoading={confirmLoading}
      >
        <Form
          className={styles.form}
          form={form}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        >
          <Form.Item label="角色名称" name="roleName" rules={[{ required: true }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item
            label="授权机构"
            name="organIds"
            rules={[{ required: true, message: '请选择授权机构' }]}
          >
            <TreeWithOutParentAndChild
              treeData={authOrg}
              placeholder="请选择授权机构"
              onChange={handleOrgTreeSelect}
            />
          </Form.Item>
          <Form.Item label="授权项目" name="projectIds">
            <TreeSelect treeData={authProj} placeholder="请选择授权项目" treeCheckable />
          </Form.Item>
          <Form.Item label="授权菜单" name="resIds">
            <AuthMenuTree treeData={authRes} checkedKeys={checkedRes} onCheck={setCheckedRes} />
          </Form.Item>
          <Form.Item label="备注" name="remarks">
            <Input.TextArea rows={4} placeholder="请输入备注" />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default Role
