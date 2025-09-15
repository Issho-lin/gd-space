/*
 * @Author: linqibin
 * @Date: 2022-02-14 12:12:11
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-17 16:05:32
 * @Description: 月卡套餐管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Query, FuncButton, Button, Table, Form, Select, NewTitle } from '@/components'
import { useColumn } from '@/hooks'
import { buildColumns } from './const'
import OperateForm from './form'
import { useApi, useResize } from '@/hooks'
import type { PackageListType } from '@/api/community/park/card'
import Main from '@/layouts/main'

const ParkMonthCardPackageManage: React.FC = () => {
  const { useParkCardPackageApi } = useApi('ParkCard')
  const {
    fetchPackageList,
    total,
    packageList,
    dispatchDeletePackage,
    dispatchAddOrUpdatePackage,
    loading,
    confirmLoading
  } = useParkCardPackageApi()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [filters, setFilters] = useState({})
  const [id, setId] = useState<number>()
  const [showModal, setShowModal] = useState(false)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()

  const [size] = useResize()

  const fetchList = useCallback(() => {
    fetchPackageList({
      ...page,
      ...filters,
    })
  }, [fetchPackageList, filters, page])

  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  const handleAdd = useCallback(() => {
    setShowModal(true)
    setId(undefined)
    form.resetFields()
  }, [form])

  const handleEdit = useCallback(
    (record: PackageListType) => {
      const parkingLotIds = record.subsidiaryList?.map((item) => item.parkingLotId)
      setShowModal(true)
      form.setFieldsValue({
        ...record,
        project: {
          key: record.projectId,
          label: record.projectName,
          value: record.projectId,
        },
        parkingLotIds: parkingLotIds ? [...new Set([...parkingLotIds])] : undefined,
      })
      setId(record.id)
    },
    [form],
  )

  const handleDelete = useCallback(
    (record: PackageListType) => {
      dispatchDeletePackage(
        {
          id: record.id,
        },
        () => {
          if (packageList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [dispatchDeletePackage, packageList.length, page.pageNum],
  )

  const handleTableActions = useCallback(
    (type: string, record: PackageListType) => {
      switch (type) {
        case 'delete':
          handleDelete(record)
          break
        case 'edit':
          handleEdit(record)
          break

        default:
          break
      }
    },
    [handleDelete, handleEdit],
  )

  const [columns] = useColumn({
    _columns: buildColumns,
    width: size > 1800 ? 65 : 90,
    actions: ['edit', 'delete'],
    onClick: handleTableActions,
    fixed: 'right',
  })

  const onOperateFinish = useCallback(
    (values) => {
      dispatchAddOrUpdatePackage(
        {
          ...values,
          id,
        },
        () => {
          const fs = filterForm.getFieldsValue()
          setFilters(fs)
          setShowModal(false)
        },
      )
    },
    [dispatchAddOrUpdatePackage, filterForm, id],
  )

  useEffect(() => {
    fetchList()
  }, [fetchList])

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
                <Button type="primary" onClick={handleAdd} icon="add">
                  新增月卡套餐
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              placeholder="请选择项目"
              options={projectOptions}
              allowClear
              showSearch
              optionFilterProp="label"
              style={{ width: 180 }}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="请输入月卡套餐" style={{ width: 203 }} />
          </Form.Item>
        </Form>
        <Button type="primary" onClick={handleSearch} icon="search">
          查询
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={packageList}
        rowKey="id"
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1200}
        loading={loading}
      />
      <OperateForm
        title={`${id ? '编辑' : '新增'}月卡套餐`}
        form={form}
        visible={showModal}
        projectOptions={projectOptions}
        onCancel={() => {
          setShowModal(false)
        }}
        onFinish={onOperateFinish}
        confirmLoading={confirmLoading}
      />
    </Main>
  )
}
export default ParkMonthCardPackageManage
