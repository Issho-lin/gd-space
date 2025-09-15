/*
 * @Author: linqibin
 * @Date: 2023-07-25 09:17:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:01:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn } from '@/hooks'
import { Switch } from 'antd'
// import { history } from 'umi'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { withImport } from '@/hoc'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const SupplierManage: React.FC = () => {
  const {
    AssetSupplier: { useAssetSupplierApi },
  } = useApi('Facility')
  const {
    getSupplierPage,
    total,
    loading,
    supplierPage,
    enableSupplier,
    exportSupplier,
    downloadTemplate,
    importSupplier,
    deleteSupplier,
  } = useAssetSupplierApi()

  const navigate = useNavigate()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  useEffect(() => {
    getSupplierPage({
      ...page,
      ...queryParams,
    })
  }, [getSupplierPage, page, queryParams])

  const onFunction = (type: string) => {
    switch (type) {
      case 'add':
        navigate(location.pathname + '/1')
        break
      case 'import':
        break
      case 'export':
        exportSupplier(queryParams)
        break
      case 'typeManage':
        navigate(location.pathname + '/4')
        break
      default:
        break
    }
  }

  const onChangeStatus = (status: number, id: number) => {
    enableSupplier.run(
      {
        id,
        supplierStatus: status,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }

  const onAction = (type: string, record: typeof supplierPage[0]) => {
    switch (type) {
      case 'edit':
        navigate(location.pathname + '/2?id=' + record.id)
        break
      case 'detail':
        navigate(location.pathname + '/3?id=' + record.id)
        break
      case 'delete':
        deleteSupplier(
          {
            id: record.id,
          },
          () => {
            if (page.pageNum > 1 && supplierPage.length === 1) {
              setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
            } else {
              setPage((p) => ({ ...p }))
            }
          },
        )
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'supplierStatus',
        title: '状态',
        render: (status: number, record: typeof supplierPage[0]) => {
          return <Switch checked={!!status} onChange={(v) => onChangeStatus(+v, record.id)} />
        },
      },
    ],
    actions: ['detail', 'edit', 'delete'],
    fixed: 'right',
    width: 180,
    onClick: onAction,
  })

  const onImport = useCallback(
    (file: File, onSuccess?: VoidFunction) => {
      importSupplier(
        {
          file,
        },
        () => {
          onSuccess?.()
          setPage((p) => ({ ...p }))
        },
      )
    },
    [importSupplier],
  )

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['typeManage', 'add', 'import', 'export']}
            onClick={onFunction}
            render={{
              import: <Import onDownload={downloadTemplate} onImport={onImport as any} />,
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={supplierPage}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || enableSupplier.loading}
      />
    </Main>
  )
}
export default SupplierManage
