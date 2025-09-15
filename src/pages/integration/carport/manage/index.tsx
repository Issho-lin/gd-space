/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:22:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:24:52
 * @Description: 集成系统-车位引导-车位管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import FilterForm from './filter'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useEffect, useState } from 'react'
import AddForm from './add'
import { withImport } from '@/hoc'
import type { CarportListType } from '@/api/integration/carport'
import Main from '@/layouts/main'

const Import = withImport(<Button type="primary">导入</Button>)

const CarportManage: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const {
    Carport: { useCarportApi },
  } = useApi('Integration')
  const {
    fetchCarportList,
    carportList,
    total,
    loading,
    dispatchExportCarportList,
    dispatchAddCarport,
    dispatchDelCarport,
  } = useCarportApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchCarportList({
      ...filters,
      ...page,
    })
  }, [fetchCarportList, filters, page])

  // const handleFunc = (type: string) => {
  //   console.log(type)
  //   if (type === 'import') {
  //     //
  //   } else {
  //     dispatchExportCarportList.run({ ...filters })
  //   }
  // }
  const onExport = () => {
    dispatchExportCarportList.run({ ...filters })
  }

  const [showAdd, setShowAdd] = useState(false)
  const [addForm] = Form.useForm()

  const handleAdd = () => {
    setShowAdd(true)
  }

  const onSearch = () => {
    setPage({ pageNum: 1 })
    updateFilters()
  }

  const onAddSubmit = (values: any) => {
    dispatchAddCarport.run(values, () => {
      setPage({ pageNum: 1 })
      setShowAdd(false)
    })
  }

  const handleDelete = (record: CarportListType) => {
    dispatchDelCarport({ id: record.id }, () => {
      setPage((p) => {
        if (p.pageNum > 1 && carportList.length === 1) {
          return {
            ...p,
            pageNum: p.pageNum - 1,
          }
        }
        return { ...p }
      })
    })
  }

  const onAction = (type: string, record: CarportListType) => {
    if (type === 'delete') {
      handleDelete(record)
    }
  }

  const [columns] = useColumn({
    _columns,
    // actions: ['delete'],
    actions: [],
    fixed: 'right',
    width: 100,
    onClick: onAction,
  })

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            // defaultCode={['add', 'import', 'export']}
            code={['export']}
            showCount={3}
            render={{
              import: <Import module="carport" icon="import" onSuccess={onSearch} />,
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  新增车位
                </Button>
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={dispatchExportCarportList.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={carportList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <AddForm
        form={addForm}
        onFinish={onAddSubmit}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        projectOpt={projectOptions}
        confirmLoading={dispatchAddCarport.loading}
      />
    </Main>
  )
}
export default CarportManage
