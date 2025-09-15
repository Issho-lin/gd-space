/*
 * @Author: linqibin
 * @Date: 2022-02-18 10:29:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 15:30:43
 * @Description: 住户授权
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import FilterForm from './filterForm'
import { useColumns, useSearch } from './hooks'
import { Table, Form } from '@/components'
import React, { useCallback, useEffect, useImperativeHandle } from 'react'
import { useApi } from '@/hooks'
import { clientColumns } from './const'
import { useResidentOperate } from '@/pages/setting/platform/resident/hook'
import AddForm from '@/pages/setting/platform/resident/add'
import EditForm from '@/pages/setting/platform/resident/edit'
import authLayout from './layout'

const ClientAuth: React.ForwardRefRenderFunction<
  any,
  {
    onAction?: (type: string, record: any) => void
  }
> = ({ onAction }, ref) => {
  const { useResidentApi } = useApi('Resident')
  const { fetchResidentList, residentList, total, loading } = useResidentApi()

  const { useFetchBuildingOptionsApi, useFetchHouseOptionsApi } = useApi('Common')
  const { fetchBuildingOptions, setBuildingOptions, buildingOptions } = useFetchBuildingOptionsApi()
  const { fetchHouseOptions, setHouseOptions, houseOptions } = useFetchHouseOptionsApi()

  const { page, setPage, filters, setFilters, handleSearch } = useSearch()

  const [filterForm] = Form.useForm()

  const {
    showModal,
    setShowModal,
    addForm,
    editForm,
    projectOptions,
    onFinish,
    showImgPath,
    handleAdd,
    handleEdit,
    handleDelete,
    // clientPhoto,
    setShowImgPath,
    setClientPhoto,
    showDrawer,
    setShowDrawer,
    setClientCode,
    confirmLoading,
  } = useResidentOperate()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        console.log(record)
        handleEdit(record)
        return
      }
      if (type === 'delete') {
        handleDelete(record, () => {
          if (residentList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setFilters((v: any) => ({ ...v }))
          }
        })
        return
      }
      onAction?.(type, record)
    },
    [handleDelete, handleEdit, onAction, page.pageNum, residentList.length, setFilters, setPage],
  )

  const { columns } = useColumns(clientColumns, handleAction)

  const fetchList = useCallback(() => {
    fetchResidentList({
      ...page,
      ...filters,
    })
  }, [fetchResidentList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onProjectChange = useCallback(
    (v) => {
      if (v) {
        fetchBuildingOptions({
          projectId: v,
        })
      } else {
        setBuildingOptions([])
      }
      setHouseOptions([])
      filterForm.setFieldsValue({
        buildingId: undefined,
        houseId: undefined,
      })
    },
    [fetchBuildingOptions, filterForm, setBuildingOptions, setHouseOptions],
  )
  const onBuildingChange = useCallback(
    (v) => {
      if (v) {
        fetchHouseOptions({
          buildingId: v,
        })
      } else {
        setHouseOptions([])
      }
      filterForm.setFieldsValue({
        houseId: undefined,
      })
    },
    [fetchHouseOptions, filterForm, setHouseOptions],
  )

  useImperativeHandle(
    ref,
    () => ({
      fetchList,
    }),
    [fetchList],
  )

  return (
    <>
      <FilterForm
        form={filterForm}
        onSearch={handleSearch}
        tree={projectOptions}
        onAdd={handleAdd}
        moduleName="client"
        onProjectChange={onProjectChange}
        onBuildChange={onBuildingChange}
        buildOptions={buildingOptions}
        houseOptions={houseOptions}
      />
      <Table
        columns={columns}
        dataSource={residentList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <AddForm
        visible={showModal}
        form={addForm}
        projectOptions={projectOptions}
        onFinish={(values) => {
          onFinish(values, fetchList)
        }}
        onUploadSuccess={(res, url) => {
          setShowImgPath(url)
          setClientPhoto(res)
        }}
        showImgPath={showImgPath}
        onCancel={() => setShowModal(false)}
        confirmLoading={confirmLoading}
      />
      <EditForm
        form={editForm}
        visible={showDrawer}
        projectOptions={projectOptions}
        onFinish={(values) => {
          onFinish(values, () => {
            fetchList()
            setShowDrawer(false)
          })
        }}
        showImgPath={showImgPath}
        // clientPhoto={clientPhoto}
        onUploadSuccess={(res, url) => {
          setShowImgPath(url)
          setClientPhoto(res)
        }}
        onCancel={() => {
          setShowDrawer(false)
          setClientCode(undefined)
        }}
        confirmLoading={confirmLoading}
      />
    </>
  )
}
export default authLayout(React.forwardRef(ClientAuth))
