/*
 * @Author: linqibin
 * @Date: 2022-01-04 18:51:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 10:15:53
 * @Description: 开放平台-产品管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Button, FuncButton, Table, Form, Query, Icon, Loading, NewTitle } from '@/components'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import { AddForm } from './form'
import Main from '@/layouts/withCard'
import Categories from './categories'
// import { history } from 'umi'
import Cards from './cards'
import styles from './index.module.less'
import { useNavigate } from 'react-router-dom'

const DeviceManage: React.FC = () => {
  const navigate = useNavigate()

  const { useFetchProductCategoryOptionsApi } = useApi('Common')
  const { useProductManageApi } = useApi('ProductManage')
  const {
    fetchProductList,
    productList,
    total,
    productCards,
    fetchProductCards,
    dispatchAddOrUpdateProduct,
    dispatchDeleteProduct,
    listLoading,
    cardLoading,
    confirmLoading,
  } = useProductManageApi()
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()

  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  // true:列表，false:卡片
  const [listType, setListType] = useState(false)
  const [productId, setProductId] = useState<number>()
  const [categoryId, setCategoryId] = useState<string>()
  const [subCategoryId, setSubCategoryId] = useState<string>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [addForm] = Form.useForm()
  const [filterForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    if (listType) {
      // 表格
      fetchProductList({
        ...page,
        categoryId,
        subCategoryId,
        ...filters,
      })
    } else {
      // 卡片
      fetchProductCards({
        categoryId,
        subCategoryId,
        ...filters,
      })
    }
  }, [listType, fetchProductList, page, categoryId, subCategoryId, filters, fetchProductCards])
  // 条件查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])
  // 新增
  const handleAdd = useCallback(() => {
    setShowModal(true)
    addForm.resetFields()
    setProductId(undefined)
  }, [addForm])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      navigate(`${location.pathname}/${record.productId}`)
      setProductId(record.productId)
    },
    [navigate],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteProduct(
        {
          productId: record.productId,
        },
        () => {
          if (listType && page.pageNum > 1 && productList.length === 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [dispatchDeleteProduct, listType, page.pageNum, productList.length],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: any) => {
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
  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      const [cid, scid] = values.productCategory
      const [moduleBrand, moduleProtocol] = values.module || []
      dispatchAddOrUpdateProduct(
        {
          ...values,
          categoryId: cid,
          subCategoryId: scid,
          productCategory: undefined,
          productId,
          moduleBrand,
          moduleProtocol,
        },
        () => {
          fetchList()
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateProduct, fetchList, productId],
  )
  // 配置表格操作项
  const [columns] = useColumn({
    _columns,
    width: 110,
    actions: ['edit', 'delete'],
    onClick: handleTableAction,
    fixed: 'right',
  })
  // 大类筛选
  const onCategory = useCallback((id?: string) => {
    setCategoryId(id)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 小类筛选
  const onSubCategory = useCallback((id?: string) => {
    setSubCategoryId(id)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])

  return (
    <Main
      noGap={true}
      card={
        <div className={styles.tools}>
          <NewTitle
            renderOperate={
              <FuncButton
                code={['add']}
                render={{
                  add: (
                    <Button type="primary" onClick={handleAdd} icon="add">
                      新增产品
                    </Button>
                  ),
                }}
              />
            }
          >
            <Form form={filterForm} layoutMode="inline" width="100%">
              <Form.Item name="productName">
                <Query placeholder="请输入产品名称查询" />
              </Form.Item>
            </Form>
            <Button type="primary" onClick={handleSearch} icon="search">
              查询
            </Button>
          </NewTitle>
        </div>
      }
    >
      <div className={styles.content}>
        <div className={styles.categories}>
          <Categories
            categoryOptions={categoryOptions}
            onCategory={onCategory}
            onSubCategory={onSubCategory}
          />
          <div className={styles['list-type']} onClick={() => setListType((type) => !type)}>
            <Icon name={!listType ? 'list' : 'card'} />
            <span className={styles.text}>{!listType ? '列表' : '卡片'}</span>
          </div>
        </div>
        {listType ? (
          <Table
            columns={columns}
            dataSource={productList}
            total={total}
            current={page.pageNum}
            pageSize={page.pageSize}
            onPageChange={setPage}
            loading={listLoading}
          />
        ) : (
          <Cards data={productCards} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        <AddForm
          title="创建产品"
          form={addForm}
          visible={showModal}
          onCancel={() => {
            setShowModal(false)
          }}
          categoryOptions={categoryOptions}
          onFinish={onFinish}
          confirmLoading={confirmLoading}
        />
      </div>
      <Loading show={!listType && cardLoading} />
    </Main>
  )
}
export default DeviceManage
