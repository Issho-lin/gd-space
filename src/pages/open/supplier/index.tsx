/*
 * @Author: linqibin
 * @Date: 2021-12-16 10:51:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 10:14:58
 * @Description: 开放平台-厂商管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Button, Table, Form, Query, FuncButton, Modal, NewTitle } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { _columns, formData } from './const'
import { Col, Input, TreeSelect } from 'antd'
import styles from './index.module.less'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Zoology: React.FC = () => {
  const { t } = useTranslation('open')
  const { useSupplierApi } = useApi('Supplier')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const {
    fetchSupplierList,
    total,
    supplierList,
    dispatchAddOrUpdateSupplier,
    dispatchDeleteSupplier,
    loading,
    confirmLoading,
  } = useSupplierApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [supplierId, setSupplierId] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchSupplierList({
      ...page,
      ...filters,
    })
  }, [fetchSupplierList, filters, page])
  // 新增
  const handleAdd = useCallback(() => {
    setShowModal(true)
  }, [])
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setSupplierId(record.supplierId)
      setShowModal(true)
      form.setFieldsValue(record)
    },
    [form],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteSupplier(
        {
          supplierId: record.supplierId,
        },
        () => {
          if (supplierList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setFilters((v) => ({
              ...v,
            }))
          }
        },
      )
    },
    [dispatchDeleteSupplier, page.pageNum, supplierList.length],
  )
  // 表格操作
  const handleTableAction = useCallback(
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
    width: 120,
    actions: ['edit', 'delete'],
    onClick: handleTableAction,
    fixed: 'right',
  })
  // 新增编辑数据提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateSupplier(
        {
          ...values,
          supplierId,
        },
        () => {
          fetchList()
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdateSupplier, fetchList, supplierId],
  )
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (!showModal) {
      setSupplierId(undefined)
      form.resetFields()
    }
  }, [form, showModal])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  {t('$新增$')}
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={filterForm} layoutMode="inline" width="100%">
          <Form.Item name="supplierName">
            <Query placeholder={t('$请输入厂商名称$')} />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onFilterFinish}>
          {t('$查询$')}
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={supplierList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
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
        width={690}
        title={t('$厂商信息$')}
        confirmLoading={confirmLoading}
      >
        <Form
          form={form}
          data={formData}
          width={600}
          layout={{
            labelCol: {
              span: 7,
            },
            wrapperCol: {
              span: 16,
            },
          }}
          row={{
            gutter: 0,
          }}
          col={{
            span: 12,
          }}
          onFinish={onFinish}
          style={{
            margin: 'auto',
          }}
        >
          <Col span={24}>
            <Form.Item
              label={t('$授权项目$')}
              name="authorizedProject"
              labelCol={{
                span: 3.5,
              }}
              wrapperCol={{
                span: 20,
              }}
              rules={[
                {
                  required: true,
                  message: t('$请选择授权项目$'),
                },
              ]}
              style={{
                marginLeft: 6,
              }}
            >
              <TreeSelect
                treeData={projectOptions}
                treeCheckable
                style={{
                  width: 500,
                  marginLeft: 2,
                }}
                placeholder={t('$请选择授权项目$')}
                virtual={false}
                dropdownRender={(node) => {
                  return <div className={styles['supplier-authorize-project']}>{node}</div>
                }}
              />
            </Form.Item>
            <Form.Item
              label={t('$备注$')}
              name="remark"
              labelCol={{
                span: 3,
              }}
              wrapperCol={{
                span: 21,
              }}
              rules={[
                {
                  required: false,
                },
              ]}
              style={{
                marginLeft: 12,
              }}
            >
              <Input.TextArea
                placeholder={t('$请输入备注$')}
                style={{
                  width: 500,
                  marginLeft: 2,
                }}
                rows={5}
              />
            </Form.Item>
          </Col>
        </Form>
      </Modal>
    </Main>
  )
}
export default Zoology
