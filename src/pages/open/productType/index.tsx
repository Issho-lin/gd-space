/*
 * @Author: linqibin
 * @Date: 2022-01-04 18:22:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 18:01:22
 * @Description: 开放平台-产品管理-产品类型
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import LeftList from './leftList'
import { Form, Query, Button, Table, Modal, FuncButton, NewTitle } from '@/components'
import { buildSubFormData, useColumns } from './const'
import { useApi, useColumn } from '@/hooks'
import styles from './leftList.module.less'

const DeviceType: React.FC = () => {
  const { useProductTypeApi } = useApi('ProductType')
  const {
    fetchProductSubCategoryList,
    subCategoryList,
    subCategoryTotal,
    setSubCategoryList,
    dispatchAddOrUpdateProductSubCategory,
    dispatchDeleteProductSubCategory,
    fetchProductCategoryList,
    categoryList,
    setCategoryList,
    loading,
    cateLoading,
  } = useProductTypeApi()

  const [categoryId, setCategoryId] = useState<string>()
  const [categoryName, setCategoryName] = useState<string>('')
  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [filters, setFilters] = useState({})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()

  const [_columns] = useColumns()
  // 获取产品小类列表
  const fetchList = useCallback(() => {
    if (!categoryId) {
      setSubCategoryList([])
      return
    }
    fetchProductSubCategoryList({
      ...page,
      categoryId,
      ...filters,
    })
  }, [categoryId, fetchProductSubCategoryList, filters, page, setSubCategoryList])
  // 条件查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])
  // 新增小类
  const handleAdd = useCallback(() => {
    setShowModal(true)
    setIsEdit(false)
    form.setFieldsValue({
      subCategoryName: undefined,
      subCategoryId: undefined,
      sort: undefined,
      categoryId,
    })
  }, [categoryId, form])
  // 编辑小类
  const handleEdit = useCallback(
    (record) => {
      setShowModal(true)
      setIsEdit(true)
      form.setFieldsValue(record)
    },
    [form],
  )
  // 启用/禁用
  const handleInvoke = useCallback(
    (record) => {
      dispatchAddOrUpdateProductSubCategory.run(
        {
          isEdit: true,
          subCategoryId: record.subCategoryId,
          subCategoryName: record.subCategoryName,
          categoryId: record.categoryId,
          subCategoryStatus: record.subCategoryStatus === 1 ? 0 : 1,
        },
        () => {
          fetchList()
          fetchProductCategoryList()
        },
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchList, fetchProductCategoryList],
  )
  // 删除小类
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteProductSubCategory(
        {
          subCategoryId: record.subCategoryId,
        },
        () => {
          if (subCategoryList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
          fetchProductCategoryList()
        },
      )
    },
    [
      dispatchDeleteProductSubCategory,
      fetchProductCategoryList,
      page.pageNum,
      subCategoryList.length,
    ],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record)
          break
        case 'invoke':
          handleInvoke(record)
          break

        default:
          break
      }
    },
    [handleDelete, handleEdit, handleInvoke],
  )
  // 配置表格操作项
  const [columns] = useColumn({
    _columns,
    width: 150,
    actions: ['edit', 'invoke', 'delete'],
    onClick: handleTableAction,
    deleteTip: (record) => {
      console.log(record)
      return `确认删除${record.subCategoryName}吗?`
    },
  })
  // 构建新增编辑表单数据
  const formData = useMemo(() => {
    return buildSubFormData(isEdit)
  }, [isEdit])
  // 小类新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateProductSubCategory.run(
        {
          isEdit,
          ...values,
        },
        () => {
          fetchList()
          setShowModal(false)
          fetchProductCategoryList()
        },
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchList, fetchProductCategoryList, isEdit],
  )
  // 大类树节点选择
  const onTreeSelect = useCallback((id?: string, name?: string) => {
    setCategoryId(id)
    setCategoryName(name || '')
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    form.setFieldsValue({
      categoryName,
    })
  }, [categoryName, form])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProductCategoryList()
  }, [fetchProductCategoryList])

  return (
    <LayoutWithLeftTree
      width={260}
      tree={
        <LeftList
          onSelect={onTreeSelect}
          fetchList={fetchProductCategoryList}
          categoryList={categoryList}
          setCategoryList={setCategoryList}
          loading={cateLoading}
        />
      }
    >
      <div>
        <NewTitle
          renderOperate={
            <FuncButton
              code={['add']}
              render={{
                add: (
                  <Button type="primary" icon="add" onClick={handleAdd}>
                    新增小类
                  </Button>
                ),
              }}
            />
          }
        >
          <Form form={filterForm} layoutMode="inline" width="100%">
            <Form.Item name="subCategoryName">
              <Query placeholder="搜索产品小类" />
            </Form.Item>
          </Form>
          <Button type="primary" icon="search" onClick={handleSearch}>
            查询
          </Button>
        </NewTitle>
        <Table
          columns={columns}
          dataSource={subCategoryList}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          total={subCategoryTotal}
          loading={loading}
        />
      </div>
      <Modal
        title={`${isEdit ? '编辑' : '新增'}产品小类`}
        open={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        width={590}
        className={styles.indextModel}
        confirmLoading={dispatchAddOrUpdateProductSubCategory.loading}
      >
        <Form
          form={form}
          data={formData}
          width={510}
          style={{ margin: 'auto' }}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
        />
      </Modal>
    </LayoutWithLeftTree>
  )
}
export default DeviceType
