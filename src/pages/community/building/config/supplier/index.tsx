/*
 * @Author: linqibin
 * @Date: 2022-04-27 16:16:31
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-07 16:16:35
 * @Description: 智慧楼控-厂商配置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { Table, Form } from '@/components'
import { useApi } from '@/hooks'
import { useColumns } from './const'
import EditForm from './edit'
import InitForm from './init'
import type { SupplierListType } from '@/api/community/building/config'

const BuildingSuppilerConfig: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useBuildingSupplierApi } = useApi('BuildingConfig')
  const {
    fetchBuildingSuppiler,
    total,
    supplierList,
    dispatchAddOrEditBuildingSupplier,
    dispatchDeleteBuildingSupplier,
    dispatchInitBuildingSupplier,
    dispatchUpdateBuildingSupplierShow,
  } = useBuildingSupplierApi()

  const [visible, setVisible] = useState(false)
  const [showInit, setShowInit] = useState(false)
  const [modalTitle, setModalTitle] = useState('')
  const [id, setId] = useState<number>()
  const [project, setProject] = useState({
    id: '',
    name: '',
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 查询表单
  const [filterForm] = Form.useForm()
  // 编辑表单
  const [editForm] = Form.useForm()
  // 初始化表单
  const [initForm] = Form.useForm()
  // 查询条件
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 列表查询
  const fetchList = useCallback(() => {
    fetchBuildingSuppiler({
      ...page,
      ...filters,
    })
  }, [fetchBuildingSuppiler, filters, page])

  // 查询监听
  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  // 新增监听
  const onAdd = useCallback(() => {
    setVisible(true)
    setModalTitle('新增厂商配置')
    setId(undefined)
  }, [])

  // 编辑
  const onEdit = useCallback(
    (record: SupplierListType) => {
      setVisible(true)
      setId(record.id)
      setModalTitle('编辑厂商配置')
      editForm.setFieldsValue({
        ...record,
        project: {
          key: record.projectId,
          value: record.projectId,
          label: record.projectName,
        },
      })
    },
    [editForm],
  )
  // 删除
  const onDelete = useCallback(
    (record: SupplierListType) => {
      dispatchDeleteBuildingSupplier(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && supplierList.length === 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            updateFilters()
          }
        },
      )
    },
    [dispatchDeleteBuildingSupplier, page.pageNum, supplierList.length],
  )

  // 初始化
  const onInit = useCallback((record: SupplierListType) => {
    setShowInit(true)
    setProject({
      id: record.supplierProjectNumber,
      name: record.projectName,
    })
  }, [])

  // 表格操作监听
  const onTableActions = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          onEdit(record)
          break
        case 'delete':
          onDelete(record)
          break
        case 'init':
          onInit(record)
          break

        default:
          break
      }
    },
    [onDelete, onEdit, onInit],
  )
  const onShowChange = useCallback(
    (record: SupplierListType, checked) => {
      console.log(checked, record)
      dispatchUpdateBuildingSupplierShow(
        {
          id: record.id,
          isShow: checked ? 1 : 0,
        },
        () => {
          setPage((p) => ({ ...p }))
        },
      )
    },
    [dispatchUpdateBuildingSupplierShow],
  )
  // 配置表格操作栏
  const [columns] = useColumns(onShowChange, onTableActions)
  // 新增编辑提交
  const onFinish = useCallback(
    (values) => {
      dispatchAddOrEditBuildingSupplier(values, () => {
        if (values.id) {
          setPage((p) => ({ ...p }))
        } else {
          setPage((p) => ({ ...p, pageNum: 1 }))
        }
        setVisible(false)
      })
    },
    [dispatchAddOrEditBuildingSupplier],
  )
  // 初始化提交
  const onInitFinish = useCallback(
    (v) => {
      dispatchInitBuildingSupplier(v, () => {
        updateFilters()
        setShowInit(false)
      })
    },
    [dispatchInitBuildingSupplier],
  )

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <FilterForm
        form={filterForm}
        projectOptions={projectOptions}
        onSearch={onSearch}
        onAdd={onAdd}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={supplierList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
      />
      <EditForm
        visible={visible}
        title={modalTitle}
        form={editForm}
        projectOptions={projectOptions}
        onCancel={() => setVisible(false)}
        onFinish={onFinish}
        id={id}
      />
      <InitForm
        form={initForm}
        visible={showInit}
        onCancel={() => setShowInit(false)}
        project={project}
        onFinish={onInitFinish}
      />
    </>
  )
}
export default BuildingSuppilerConfig
