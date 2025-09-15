/*
 * @Author: linqibin
 * @Date: 2021-12-17 14:57:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 08:50:15
 * @Description: 短信管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Title, Button, Table, Form, Query, FuncButton, Modal } from '@/components'
import { _columns, buildFormData } from './const'
import { useApi, useColumn } from '@/hooks'
import Main from '@/layouts/main'

const Sms: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { useSmsApi } = useApi('Sms')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchSmsList, smsList, total, dispatchAddOrUpdateSms, dispatchDeleteSms, loading, confirmLoading } = useSmsApi()
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()
  const [form] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchSmsList({
      ...page,
      ...filters,
    })
  }, [page, filters, fetchSmsList])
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
  const handleAdd = useCallback((code) => {
    if (code === 'add') {
      setShowModal(true)
    }
  }, [])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setId(record.id)
      setShowModal(true)
      form.setFieldsValue(record)
    },
    [form],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteSms(
        {
          id: record.id,
        },
        () => {
          if (smsList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [dispatchDeleteSms, page.pageNum, smsList.length],
  )
  // 表格操作
  const handleAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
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
  // 配置表格操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    onClick: handleAction,
    width: 110,
    fixed: 'right',
  })
  // 表单构建数据
  const formData = useMemo(() => {
    return buildFormData({
      projectOptions,
      isEdit: !!id,
    })
  }, [projectOptions, id])
  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateSms(
        {
          ...values,
          id,
        },
        () => {
          fetchList()
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateSms, fetchList, id],
  )

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (!showModal) {
      setId(undefined)
      form.resetFields()
    }
  }, [form, showModal])
  return (
    <Main>
      <Title>
        <Form form={filterForm} layoutMode="inline" width="100%">
          <Form.Item name="searchKey">
            <Query placeholder="输入项目名称、短信名称、厂商" />
          </Form.Item>
        </Form>
        <FuncButton code={['add']} onClick={handleAdd}>
          <Button type="primary" icon="search" onClick={handleSearch}>
            查询
          </Button>
        </FuncButton>
      </Title>
      <Table
        columns={columns}
        dataSource={smsList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX={1300}
        loading={loading}
      />
      <Modal
        open={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        title={id ? '编辑' : '新增'}
        confirmLoading={confirmLoading}
      >
        <Form
          form={form}
          data={formData}
          style={{ margin: 'auto' }}
          width={400}
          onFinish={onFinish}
        />
      </Modal>
    </Main>
  )
}
export default Sms
