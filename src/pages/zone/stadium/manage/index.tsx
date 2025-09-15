/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:13:15
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/main'
import SearchForm from './search'
import { Form, Switch } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { FuncButton, NewTitle, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import { _columns } from './const'
import { useNavigate } from 'react-router-dom'
import Cache from '@/utils/cache'

const StadiumManage: React.FC = () => {
  const {
    ZoneStadium: { useStadiumApi },
  } = useApi('Zone')
  const { getStadiumPages, records, total, loading, activeVenue, deleteStadium } = useStadiumApi()

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    getStadiumPages({
      ...page,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams])

  const navigate = useNavigate()

  const onAdd = () => {
    Cache.remove('venueId')
    navigate(location.pathname + '/1')
  }

  const onActions = async (actionType: string, record: (typeof records)[0]) => {
    if (actionType === 'edit') {
      navigate(location.pathname + '/2?venueId=' + record.venueId, { state: record })
    } else if (actionType === 'detail') {
      navigate(location.pathname + '/3?venueId=' + record.venueId, { state: record })
    } else if (actionType === 'delete') {
      const code = await deleteStadium({ venueId: record.venueId })
      if (code !== 200) {
        return
      }
      if (page.pageNum > 1 && records.length === 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    }
  }

  const onSwitch = async (record: (typeof records)[0]) => {
    const res = await activeVenue({ venueId: record.venueId, status: +!record.venueStatus })
    if (res === 200) {
      setPage((p) => ({ ...p }))
    }
  }

  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        key: 'venueStatus',
        title: '状态',
        render: (v: number, record: (typeof records)[0]) => (
          <Switch checked={!!v} onChange={() => onSwitch(record)} />
        ),
      },
    ],
    actions: ['edit', 'delete', 'detail'],
    width: 160,
    fixed: 'right',
    onClick: onActions,
  })

  return (
    <Layout>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="venueId"
        order
        columns={columns}
        dataSource={records}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Layout>
  )
}
export default StadiumManage
