/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-11 18:23:01
 * @Description: 周边配套
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form, Drawer } from '@/components'
import { useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import { useProjectBusinessApi } from '@/hooks/useApi/setting/platform/project'
import { AddForm } from './addForm'
import { EditForm } from './editForm'
import DataPanel from '@/pages/operate/alarmCenter/list/dataPanel'
import { useTranslation } from 'react-i18next'
const ProjectBusinessType: React.FC<{
  visible: boolean
  onClose: () => void
  projectId?: number
  proBusSelOp?: any
}> = ({ visible, onClose, projectId, proBusSelOp }) => {
  const { t } = useTranslation('platform')
  const {
    loading,
    total,
    projectBusinessList,
    fetchProjectBusinessList,
    dispatchAddProjectBusiness,
    dispatchUpdateProjectBusiness,
    dispatchDeleteProjectBusiness,
    proBusLoading,
    projectBusinessStatic,
    fetchProjectBusinessStatic,
  } = useProjectBusinessApi()
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [form] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [editForm] = Form.useForm()
  const [showEditModal, setShowEditModal] = useState(false)
  const [editId, setEditId] = useState()
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({
      pageNum: 1,
    })
  }, [setPage, updateFilters])
  const fetchList = useCallback(() => {
    if (!projectId) {
      return
    }
    fetchProjectBusinessList({
      ...page,
      ...filters,
      projectId,
    })
  }, [fetchProjectBusinessList, filters, page, projectId])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const updataStatic = useCallback(() => {
    if (!projectId) return
    fetchProjectBusinessStatic({
      projectId,
    })
  }, [fetchProjectBusinessStatic, projectId])
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteProjectBusiness(
        {
          id: record.id,
        },
        () => {
          if (projectBusinessList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            fetchList()
          }
          updataStatic()
        },
      )
    },
    [
      dispatchDeleteProjectBusiness,
      fetchList,
      page.pageNum,
      projectBusinessList.length,
      setPage,
      updataStatic,
    ],
  )
  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'edit') {
        setShowEditModal(true)
        editForm?.setFieldsValue({
          ...record,
          constantsValue: record?.constantsValue?.toString(),
        })
        setEditId(record.id)
        return
      }
      if (type === 'delete') {
        handleDelete(record)
        return
      }
    },
    [editForm, handleDelete],
  )
  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })
  const onModalFinish = useCallback(
    (values) => {
      dispatchAddProjectBusiness(
        {
          ...values,
          projectId,
          constantsType: 'project.business.type',
        },
        {
          onSuccess: () => {
            setShowModal(false)
            form?.resetFields()
            setPage((p) => ({
              ...p,
              pageNum: 1,
            }))
            updataStatic()
          },
        },
      )
    },
    [dispatchAddProjectBusiness, form, projectId, setPage, updataStatic],
  )
  const onEditModalFinish = useCallback(
    (values) => {
      dispatchUpdateProjectBusiness(
        {
          ...values,
          projectId,
          id: editId,
        },
        {
          onSuccess: () => {
            editForm?.resetFields()
            setShowEditModal(false)
            fetchList()
            updataStatic()
          },
        },
      )
    },
    [dispatchUpdateProjectBusiness, editForm, editId, fetchList, projectId, updataStatic],
  )
  return (
    <Drawer width={1040} visible={visible} onClose={onClose} forceRender title={t('$周边配套$')}>
      <DataPanel
        data={projectBusinessStatic}
        updata={updataStatic}
        loading={proBusLoading}
        borderless
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={() => setShowModal(true)}>
                  {t('$新增$')}
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} proBusSelOp={proBusSelOp} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={projectBusinessList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />

      <AddForm
        form={form}
        proBusSelOp={proBusSelOp}
        onFinish={onModalFinish}
        showModal={showModal}
        onOk={() => {
          form.submit()
        }}
        onCancel={() => {
          setShowModal(false)
          form?.resetFields()
        }}
      />

      <EditForm
        form={editForm}
        proBusSelOp={proBusSelOp}
        onFinish={onEditModalFinish}
        showModal={showEditModal}
        onOk={() => {
          editForm.submit()
        }}
        onCancel={() => {
          setShowEditModal(false)
          setEditId(undefined)
          editForm?.resetFields()
        }}
      />
    </Drawer>
  )
}
export default ProjectBusinessType
