/*
 * @Author: linqibin
 * @Date: 2023-02-14 10:13:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 14:19:31
 * @Description: 集成系统-能耗分析-仪表配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import FilterForm from './filter'
import { useColumnConfig } from './const'
import { useCallback, useEffect, useState } from 'react'
import { useTable, useApi } from '@/hooks'
import BindModal from './bind'
import type { MeterConfigListType } from '@/api/integration/energy'
import Main from '@/layouts/main'

const MeterConfig: React.FC = () => {
  const {
    Energy: { useMeterConfigApi },
  } = useApi('Integration')
  const {
    fetchMeterConfigList,
    total,
    loading,
    meterConfigList,
    dispatchExportMeterConfig,
    dispatchDelMeterConfig,
    fetchMeterConfigDevTypeList,
    devTypeOpt,
  } = useMeterConfigApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchMeterConfigDevTypeList()
  }, [fetchMeterConfigDevTypeList])

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, updateFilters, filters } = useTable(filterForm)

  const [statusVal, setStatusVal] = useState(-1)
  const [typeVal, setTypeVal] = useState(-1)

  useEffect(() => {
    fetchMeterConfigList({
      ...page,
      ...filters,
      subCategoryId: typeVal === -1 ? undefined : typeVal,
      deviceStatus: statusVal === -1 ? undefined : statusVal,
    })
  }, [page, filters, fetchMeterConfigList, typeVal, statusVal])

  const [addShow, setAddShow] = useState(false)
  const [operateType, setOperateType] = useState('add')
  const [curData, setCurData] = useState<MeterConfigListType>()

  const onAddCancel = useCallback(() => {
    setAddShow(false)
  }, [])

  const onAddOk = useCallback(() => {
    setAddShow(false)
    if (operateType === 'add') {
      setPage({ pageNum: 1 })
    } else {
      setPage((p) => ({ ...p }))
    }
  }, [operateType, setPage])

  const handleExport = () => {
    dispatchExportMeterConfig.run({
      ...filters,
      subCategoryId: typeVal === -1 ? undefined : typeVal,
      deviceStatus: statusVal === -1 ? undefined : statusVal,
    })
  }

  const handleAdd = () => {
    setAddShow(true)
    setOperateType('add')
  }

  const handleDelete = (record: MeterConfigListType) => {
    dispatchDelMeterConfig(
      {
        id: record.id,
      },
      () => {
        setPage((p) => {
          if (p.pageNum > 1 && meterConfigList.length === 1) {
            return {
              ...p,
              pageNum: p.pageNum - 1,
            }
          }
          return { ...p }
        })
      },
    )
  }

  const handleEdit = (record: MeterConfigListType) => {
    setAddShow(true)
    setOperateType('edit')
    setCurData(record)
  }

  const onActions = (type: string, record: MeterConfigListType) => {
    if (type === 'delete') {
      handleDelete(record)
    } else if (type === 'edit') {
      handleEdit(record)
    }
  }
  const onTypeFilter = (v: any) => {
    console.log(v)
    setTypeVal(v)
  }
  const onStatusFilter = (v: any) => {
    console.log(v)
    setStatusVal(v)
  }

  const onReset = () => {
    setTypeVal(-1)
    setStatusVal(-1)
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const [columns] = useColumnConfig({
    onActions,
    onTypeFilter,
    onStatusFilter,
    typeVal,
    statusVal,
    typeOpt: devTypeOpt,
  })
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export', 'add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  关联设备
                </Button>
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={handleExport}
                  loading={dispatchExportMeterConfig.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm
          form={filterForm}
          onReset={onReset}
          onSearch={onSearch}
          projectOpt={projectOptions}
        />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={meterConfigList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <BindModal
        visible={addShow}
        onCancel={onAddCancel}
        onOk={onAddOk}
        devTypeOpt={devTypeOpt}
        data={curData}
        operateType={operateType}
        projectOpt={projectOptions}
      />
    </Main>
  )
}
export default MeterConfig
