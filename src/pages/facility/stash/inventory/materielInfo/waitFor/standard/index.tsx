/*
 * @Author: linqibin
 * @Date: 2023-07-31 15:05:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:29:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import SearchForm from '../search'
import { _columns } from './const'
import Supplement from '../supplement'
import ChangeDate from '../changeDate'
import Detail from './detail'
import dayjs from 'dayjs'
import { message } from 'antd'
// import { history } from 'umi'
import Project from '../project'
import { useNavigate } from 'react-router-dom'

const disabledStyle: React.CSSProperties = { pointerEvents: 'none', color: '#BBCBE5' }

const Standard: React.FC = () => {
  const {
    StashWaitFor: { useStashWaitForMaterialStandard },
  } = useApi('Facility')
  const {
    getStandardMaterialPages,
    standardMaterialPages,
    total,
    loading,
    exportStandardMaterial,
    supplementStandardMaterial,
    batchSupplementStandardMaterial,
    batchUpdateArrivalTime,
  } = useStashWaitForMaterialStandard()

  const navigate = useNavigate()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startDate, endDate] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      startDate,
      endDate,
      time: undefined,
    }
  }, {})
  const [queryProjectId, setQueryProjectId] = useState<number>()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // const [status, setStatus] = useState(-1)

  useEffect(() => {
    if (!queryProjectId) {
      return
    }
    getStandardMaterialPages({
      ...queryParams,
      ...page,
      projectId: queryProjectId,
    })
  }, [queryParams, page, getStandardMaterialPages, queryProjectId])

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

  const [showSupplement, setShowSupplement] = useState(false)
  const [showChangeDate, setShowChangeDate] = useState(false)
  const [showDetail, setShowDetail] = useState(false)

  const [status, setStatus] = useState<number>()
  const [materialId, setMaterialId] = useState<number>()
  const [projectId, setProjectId] = useState<number>()
  const [isBatch, setIsBatch] = useState(false)
  const [selectedKeys, setSelectedKeys] = useState([])
  const [selectedRows, setSelectedRows] = useState<typeof standardMaterialPages>([])
  const [curRow, setCurRow] = useState<(typeof standardMaterialPages)[0]>()

  const onActions = (type: string, record: (typeof standardMaterialPages)[0]) => {
    setMaterialId(record.materialId)
    setProjectId(record.projectId)
    setStatus(record.status)
    setCurRow(record)
    if (type === 'supplement') {
      setIsBatch(false)
      setShowSupplement(true)
    } else if (type === 'detail') {
      setShowDetail(true)
    }
  }

  const onExport = () => {
    exportStandardMaterial.run({
      ...queryParams,
      projectId: queryProjectId,
    })
  }

  const onFunction = (type: string) => {
    if (type === 'batchSupplement') {
      if (selectedKeys.length === 0) {
        return message.info('请选择【待补料】的物料')
      }
      setIsBatch(true)
      setShowSupplement(true)
    } else if (type === 'batchChangeDate') {
      if (selectedKeys.length === 0) {
        return message.info('请选择需要改期的物料')
      }
      setShowChangeDate(true)
    } else if (type === 'export') {
      onExport()
    }
  }

  // const [filterColumns] = useFilters({
  //   _columns: [
  //     ..._columns,
  //     {
  //       key: 'status',
  //       title: '状态',
  //       filters: [],
  //       onFilter: setStatus,
  //       filterVal: status,
  //     },
  //   ],
  // })

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'supplement'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
    renderCustom: {
      supplement: (record: (typeof standardMaterialPages)[0]) => (
        <a style={record.status > 0 ? disabledStyle : {}}>
          {record.status > 0 ? '已补料' : '补料'}
        </a>
      ),
    },
  })

  const onConfirmSupplement = (isNotifyApplicant: number) => {
    console.log(isNotifyApplicant)
    if (!isBatch) {
      if (!materialId || !projectId) {
        return
      }
      supplementStandardMaterial.run(
        {
          materialId,
          isNotifyApplicant,
          projectId,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowSupplement(false)
        },
      )
    } else {
      batchSupplementStandardMaterial.run(
        {
          subscriptionMaterialList: selectedRows
            .filter((item) => item.status === 0)
            .map((item) => ({
              materialId: item.materialId,
              projectId: item.projectId,
              // status: item.status
            })),
          isNotifyApplicant,
        },
        () => {
          setPage((p) => ({ ...p }))
          setShowSupplement(false)
        },
      )
    }
  }

  const onConfirmChangeDate = (values: any) => {
    batchUpdateArrivalTime.run(
      {
        ...values,
        subscriptionMaterialList: selectedRows.map((item) => ({
          materialId: item.materialId,
          projectId: item.projectId,
          status: item.status,
        })),
      },
      () => {
        setPage((p) => ({ ...p }))
        setShowChangeDate(false)
      },
    )
  }

  const onInStore = () => {
    navigate('/facilities/stash/inventory/inAndOut?active=in&operate=add', {
      state: {
        materialList: isBatch ? selectedRows.filter((item) => item.status === 0) : [curRow],
        isWaitMaterialInbound: 1,
      },
    })
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            onClick={onFunction}
            code={['export', 'batchSupplement', 'batchChangeDate']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportStandardMaterial.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <Project value={queryProjectId} onChange={setQueryProjectId} />
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={standardMaterialPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: (keys: any, rows: any) => {
            setSelectedKeys(keys)
            setSelectedRows(rows)
          },
          // getCheckboxProps: (record: typeof standardMaterialPages[0]) => ({
          //   disabled: record.status > 1,
          // }),
        }}
      />
      <Supplement
        visible={showSupplement}
        onCancel={() => setShowSupplement(false)}
        onOk={onConfirmSupplement}
        isBatch={isBatch}
        total={selectedKeys.length}
        inStorage={true}
        onInStore={onInStore}
        confirmLoading={
          supplementStandardMaterial.loading || batchSupplementStandardMaterial.loading
        }
      />
      <ChangeDate
        visible={showChangeDate}
        onCancel={() => setShowChangeDate(false)}
        onOk={onConfirmChangeDate}
        confirmLoading={batchUpdateArrivalTime.loading}
      />
      <Detail
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        materialId={materialId}
        projectId={projectId}
        status={status}
      />
    </>
  )
}
export default Standard
