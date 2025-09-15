import Layout from '@/layouts/main'
import Statistic from './statistic'
import { Button, FuncButton, NewTitle, Table } from '@components'
import SearchForm from './search'
import { Form, Tabs } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import { useApi, useColumn, useLocation } from '@hooks'
import { _columns } from './const'
import { useNavigate } from 'react-router-dom'

const StadiumOrder: React.FC = () => {
  const {
    ZoneStadium: { useOrderApi },
  } = useApi('Zone')
  const {
    getOrderCategory,
    orderCategory,
    getOrderStatistics,
    statistics,
    getOrderPage,
    records,
    total,
    loading,
    exportOrderExcel,
    exportLoading,
  } = useOrderApi()

  useEffect(() => {
    getOrderStatistics()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    getOrderCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { query } = useLocation<{ activeKey: string }>()

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = searchForm.getFieldsValue()
    const [startTime, endTime] = time?.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm')) ?? []
    return {
      ...rest,
      startTime,
      endTime,
    }
  }, {})
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [categoryId, setCategoryId] = useState<string>()

  useEffect(() => {
    if (query.activeKey) {
      setCategoryId(query.activeKey)
    } else if (orderCategory?.length) {
      setCategoryId(orderCategory[0].tabKey)
    }
  }, [orderCategory, query.activeKey])

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    console.log(queryParams, page)
    if (!categoryId) {
      return
    }
    getOrderPage({
      ...queryParams,
      ...page,
      categoryId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryId, page, queryParams])

  const onChangeTab = (v: string) => {
    console.log(v)
    setCategoryId(v)
    searchForm.resetFields()
    onSearch()
  }

  const navigate = useNavigate()

  const onAction = (actionType: string, record: (typeof records)[0]) => {
    if (actionType === 'detail') {
      navigate(location.pathname + '/' + record.orderId + '?categoryId=' + categoryId)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
  })

  const onExport = () => {
    if (!categoryId) {
      return
    }
    exportOrderExcel({
      ...queryParams,
      categoryId,
    })
  }

  return (
    <Layout>
      <Statistic data={statistics} />
      <Tabs items={orderCategory} activeKey={categoryId} onChange={onChangeTab} />
      <NewTitle
        screenAdaptation
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={onExport} loading={exportLoading}>
                  导出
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
        rowKey="orderId"
        columns={columns}
        dataSource={records}
        loading={loading}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </Layout>
  )
}
export default StadiumOrder
