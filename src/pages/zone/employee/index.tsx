/*
 * @Author: linqibin
 * @Date: 2024-10-23 10:22:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-05 15:53:59
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Layout from '@/layouts/main'
import SearchForm from './search'
import { Button, FuncButton, NewTitle, Table } from '@components'
import { Form, Modal } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { useApi, useColumn } from '@hooks'
import { withImport } from '@/hoc'
import { _columns } from './const'
import CreateModal from './create'
import { useCrudEmployee } from './hook'
import ImportForm from './import'
import { downloadExcel } from '@/utils/file'

const Import = withImport()

const EnterpriseManage: React.FC = () => {
  const {
    ZoneEmployee: { useEmployeeApi },
  } = useApi('Zone')
  const {
    getEmployeePage,
    records,
    total,
    pageLoading,
    downloadEmployeeExcelTemplate,
    importEmployee,
  } = useEmployeeApi()

  const { onAdd, onDelete, onEdit, onFinish, showModal, form, confirmLoading, setShowModal, id } =
    useCrudEmployee()

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getEmployeePage({ ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams, page])

  const onActions = async (type: string, record: (typeof records)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      await onDelete(record, () => {
        if (records.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    width: 140,
    actions: ['edit', 'delete'],
    fixed: 'right',
    onClick: onActions,
  })

  const handleFinish = (v) => {
    onFinish(v, (type: string) => {
      if (type === 'add') {
        setPage((p) => ({ ...p, pageNum: 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    })
  }

  const [importValue, setImportValue] = useState<{ projectId: number; enterpriseId: number }>()

  const onImportFormChange = (v) => {
    if (Array.isArray(v) && v.length === 2) {
      setImportValue({
        projectId: v[0],
        enterpriseId: v[1],
      })
    } else {
      setImportValue(undefined)
    }
  }

  const [modal, contextHolder] = Modal.useModal()

  const onImport = async (file: any, cb?: VoidFunction) => {
    await importEmployee(
      { file, ...importValue },
      () => {
        cb?.()
        setPage((p) => ({ ...p, pageNum: 1 }))
      },
      (err: any) => {
        modal.warning({
          centered: true,
          content: (
            <span>
              数据在导入过程中出现了点错误，请
              <a
                onClick={() => {
                  downloadExcel(err)
                }}
              >
                （点击下载）
              </a>
              错误信息文件进行查看
            </span>
          ),
        })
      },
    )
  }

  return (
    <Layout>
      <NewTitle
        screenAdaptation
        renderOperate={
          <FuncButton
            code={['add', 'import']}
            render={{
              import: (
                <Import
                  disabled={!importValue?.enterpriseId}
                  onDownload={downloadEmployeeExcelTemplate}
                  onImport={onImport}
                >
                  <ImportForm onChange={onImportFormChange} />
                </Import>
              ),
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        total={total}
        loading={pageLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <CreateModal
        visible={showModal}
        onCancel={() => setShowModal(false)}
        title={id ? '编辑员工' : '新增员工'}
        form={form}
        onFinish={handleFinish}
        confirmLoading={confirmLoading}
      />
      {contextHolder}
    </Layout>
  )
}
export default EnterpriseManage
