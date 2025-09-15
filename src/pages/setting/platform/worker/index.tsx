/*
 * @Author: linqibin
 * @Date: 2021-12-17 11:12:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-04 15:03:58
 * @Description: 装维管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Button, Title, Form, Table, Query, Modal, FuncButton } from '@/components'
import { _columns, buildFormData } from './const'
import { useApi, useColumn } from '@/hooks'
import { Select } from 'antd'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Worker: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useWorkerApi } = useApi('Worker')
  const { useAccountApi } = useApi('Account')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const {
    workerList,
    fetchWorkerList,
    total,
    dispatchAddOrUpdateWorker,
    dispatchAuthWorkerProject,
    dispatchDeleteWorker,
    loading,
    confirmLoading,
    authLoading,
  } = useWorkerApi()
  const { fetchAccountRoles, accountRoles } = useAccountApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [workerId, setWorkerId] = useState<number>()
  const [action, setAction] = useState('')
  const [filterForm] = Form.useForm()
  const [form] = Form.useForm()

  // 获取列表
  const fetchList = useCallback(() => {
    fetchWorkerList({
      ...page,
      ...filters,
    })
  }, [fetchWorkerList, page, filters])
  // 条件查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  // 新增
  const handleAdd = useCallback((type) => {
    if (type === 'add') {
      setShowModal(true)
      setAction('add')
    }
  }, [])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setShowModal(true)
      setWorkerId(record.workerId)
      form.setFieldsValue(record)
    },
    [form],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteWorker(
        {
          workerId: record.workerId,
        },
        () => {
          if (workerList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setFilters((fs) => ({
              ...fs,
            }))
          }
        },
      )
    },
    [dispatchDeleteWorker, page.pageNum, workerList.length],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      setAction(type)
      switch (type) {
        case 'edit':
        case 'auth':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: 160,
    actions: ['edit', 'auth', 'delete'],
    onClick: handleTableAction,
    fixed: 'right',
  })
  // 生成表单数据
  const formData = useMemo(() => {
    const data: any = buildFormData({
      roleOptions: accountRoles,
    })
    const projectFormData = {
      key: '5',
      field: 'SELECT',
      name: 'projectIds',
      label: t('$授权项目$'),
      options: projectOptions,
      props: {
        mode: 'multiple',
      },
      rules: [
        {
          required: true,
          message: t('$请选择授权项目$'),
        },
      ],
    }
    switch (action) {
      case 'edit':
        return data
      case 'add':
        return [...data, projectFormData]
      case 'auth':
        return [projectFormData]
      default:
        break
    }
  }, [accountRoles, t, projectOptions, action])
  // 操作数据提交
  const onFinish = useCallback(
    (values) => {
      let dispatch: any = dispatchAddOrUpdateWorker
      if (action === 'auth') {
        dispatch = dispatchAuthWorkerProject
      }
      dispatch(
        {
          ...values,
          workerId,
        },
        () => {
          setShowModal(false)
          fetchList()
        },
      )
    },
    [dispatchAddOrUpdateWorker, action, workerId, dispatchAuthWorkerProject, fetchList],
  )
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchAccountRoles()
  }, [fetchAccountRoles])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setWorkerId(undefined)
    }
  }, [form, showModal])
  return (
    <Main>
      <Title>
        <Form form={filterForm} layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              style={{
                width: 160,
              }}
              placeholder={t('$选择授权项目$')}
              allowClear
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder={t('$输入用户ID、手机号码、用户姓名$')} />
          </Form.Item>
        </Form>
        <FuncButton code={['add']} onClick={handleAdd}>
          <Button type="primary" onClick={handleSearch} icon="search">
            {t('$查询$')}
          </Button>
        </FuncButton>
      </Title>

      <Table
        columns={columns}
        dataSource={workerList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Modal
        open={showModal}
        title={action === 'auth' ? t('$授权$') : t('$用户信息$')}
        onCancel={() => {
          setShowModal(false)
        }}
        maskClosable={false}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={action === 'auth' ? authLoading : confirmLoading}
      >
        <Form
          form={form}
          data={formData}
          width={400}
          style={{
            margin: 'auto',
          }}
          onFinish={onFinish}
        />
      </Modal>
    </Main>
  )
}
export default Worker
