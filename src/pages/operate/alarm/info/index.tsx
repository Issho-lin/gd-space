/*
 * @Author: linqibin
 * @Date: 2021-12-28 16:02:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 08:56:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Title, ButtonSeries, Button, Table } from '@/components'
import { _columns } from './const'
import { useApi, useColumn, useLocation } from '@/hooks'
import FilterForm from './filter'
import { useCallback, useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import Detail from './detail'
import Main from '@/layouts/main'
// import type { IRouteComponentProps } from 'umi'

const AlarmInfo: React.FC = () => {
  const { useFetchAlarmListApi } = useApi('AlarmManage')
  const { alarmList, total, fetchAlarmList } = useFetchAlarmListApi()

  const location = useLocation()

  const [filterForm] = Form.useForm()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filters, updateFilters] = useReducer(() => {
    console.log(filterForm.getFieldValue('times'))

    return {
      ...filterForm.getFieldsValue(),
      times: undefined,
      beginTime: filterForm.getFieldValue('times')
        ? dayjs(filterForm.getFieldValue('times')[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filterForm.getFieldValue('times')
        ? dayjs(filterForm.getFieldValue('times')[1])?.format('YYYY-MM-DD')
        : undefined,
    }
  }, {})

  const [showDetail, setShowDetail] = useState(false)
  const [detailInfo, setDetailInfo] = useState({})

  // 获取列表
  const fetchList = useCallback(() => {
    fetchAlarmList({ ...filters, ...page })
  }, [fetchAlarmList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleTableActions = useCallback((type, record: any) => {
    if (type === 'detail') {
      setShowDetail(true)
      setDetailInfo({
        tableName: record.tableName,
        tableId: record.tableId,
        id: record.id,
      })
    }
  }, [])

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    width: 80,
    onClick: handleTableActions,
    fixed: 'right',
  })

  useEffect(() => {
    const { id, tableName, tableId } = location.query
    setTimeout(() => {
      if (id && tableName && tableId) {
        setShowDetail(true)
        setDetailInfo({
          tableName,
          id: id,
          tableId: tableId,
        })
      }
    }, 500)
  }, [location])

  return (
    <Main>
      <Title screenAdaptation={true}>
        <FilterForm form={filterForm} />
        <ButtonSeries>
          <Button
            type="primary"
            icon="search"
            onClick={() => {
              updateFilters()
              setPage((p) => ({ ...p, pageNum: 1 }))
            }}
          >
            查询
          </Button>
        </ButtonSeries>
      </Title>
      <Table
        columns={columns}
        dataSource={alarmList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(record) => record.id}
        scrollX={1300}
      />
      <Detail
        info={detailInfo}
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        onHandleSuccess={fetchList}
      />
    </Main>
  )
}
export default AlarmInfo
