/*
 * @Author: linqibin
 * @Date: 2021-12-07 16:40:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:26:44
 * @Description: 住户数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState, useEffect } from 'react'
import { Button, Form, Table, FuncButton, NewTitle } from '@/components'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import AddForm from './add'
import DetailForm from './detail'
import ImportForm from './import'
import { withImport } from '@/hoc'
import { useResidentOperate } from './hook'
import FilterForm from './filters'
import type { ListType } from '@/api/setting/platform/resident'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)
const Resident: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useResidentApi } = useApi('Resident')
  const { fetchResidentList, total, residentList, loading } = useResidentApi()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, setFilters] = useState({})
  const [importValue, setImportValue] = useState<any>()
  const [filterForm] = Form.useForm()
  const {
    addForm,
    editForm,
    clientPhoto,
    onFinish,
    showModal,
    setShowModal,
    showDrawer,
    setShowDrawer,
    setShowImgPath,
    setClientPhoto,
    setClientCode,
    showImgPath,
    projectOptions,
    handleAdd,
    handleEdit,
    handleDelete,
    confirmLoading,
  } = useResidentOperate()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchResidentList({
      ...page,
      ...filters,
    })
  }, [fetchResidentList, page, filters])
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: ListType) => {
      switch (type) {
        case 'detail':
          handleEdit(record)
          break
        case 'delete':
          handleDelete(record, () => {
            if (residentList.length === 1 && page.pageNum > 1) {
              setPage((p) => ({
                ...p,
                pageNum: p.pageNum - 1,
              }))
            } else {
              setFilters((fs) => ({
                ...fs,
              }))
            }
          })
          break
        default:
          break
      }
    },
    [handleDelete, handleEdit, page.pageNum, residentList.length],
  )
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'delete'],
    onClick: handleTableAction,
    width: 40,
    fixed: 'right',
  })
  // 条件查询
  const handleFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  // 导入前的表单选择（项目，楼栋）
  const handleImportFormChange = useCallback((v) => {
    if (Array.isArray(v) && v.length === 2) {
      setImportValue({
        projectId: v[0],
        buildingId: v[1],
      })
    } else {
      setImportValue(undefined)
    }
  }, [])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (!showDrawer) {
      setClientCode(undefined)
    }
  }, [setClientCode, showDrawer])
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'import']}
            render={{
              import: (
                <Import
                  disabled={!importValue}
                  module="resident"
                  icon="import"
                  params={importValue}
                  onSuccess={fetchList}
                >
                  <ImportForm projectOptions={projectOptions} onChange={handleImportFormChange} />
                </Import>
              ),
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  {t('$新增$')}
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} projectOptions={projectOptions} />
        <Button type="primary" onClick={handleFilterFinish} icon="search">
          {t('$查询$')}
        </Button>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={residentList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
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
      <DetailForm
        form={editForm}
        projectOptions={projectOptions}
        showDrawer={showDrawer}
        onClose={() => {
          setShowDrawer(false)
          setClientCode(undefined)
        }}
        showImgPath={showImgPath}
        clientPhoto={clientPhoto}
        onUploadSuccess={(res, url) => {
          setShowImgPath(url)
          setClientPhoto(res)
        }}
        onFinish={(values) => {
          onFinish(values, fetchList)
        }}
      />
    </Main>
  )
}
export default Resident
