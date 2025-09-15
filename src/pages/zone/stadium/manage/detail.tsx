import Layout from '@/layouts/detail'
import { Descriptions, Modal, SubTitle, Table } from '@components'
import { infoColumns } from './const'
import { useEffect, useMemo, useState } from 'react'
import type { ResStadiumPages } from '@/api/zone/stadium'
import { useUserStore } from '@store/user'
import { fifthColumns, fourthColumns, thirdColumns } from './create/const'
import { useApi, useColumn, useLocation } from '@hooks'

const PageTable: React.FC<{
  rowKey: string
  columns: any[]
  records: any[]
  total: number
  loading: boolean
  fetch: (params: any) => any
}> = ({ rowKey, columns, records, total, loading, fetch }) => {
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const { query } = useLocation<{ venueId: string }>()

  useEffect(() => {
    if (!query.venueId) {
      return
    }
    fetch({ ...page, venueId: +query.venueId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query.venueId])

  return (
    <Table
      rowKey={rowKey}
      columns={columns}
      dataSource={records}
      total={total}
      loading={loading}
      current={page.pageNum}
      pageSize={page.pageSize}
      onPageChange={setPage}
    />
  )
}

const StadiumDetail: React.FC = () => {
  const info = useMemo<ResStadiumPages>(() => {
    return history.state.usr
  }, [])

  const imagePath = useUserStore((state) => state.imagePath)

  const {
    ZoneStadium: { useStadiumAreaApi, useStadiumTimeRangeApi, useStadiumPriceSchemeApi },
  } = useApi('Zone')
  const {
    getStadiumAreaPages,
    records: areaRecords,
    total: areaTotal,
    loading: areaLoading,
  } = useStadiumAreaApi()

  const {
    getStadiumTimeRangePages,
    total: timeTotal,
    records: timeRecords,
    loading: timeLoading,
  } = useStadiumTimeRangeApi()

  const {
    getStadiumPriceSchemePages,
    total: schemeTotal,
    schemePages,
    loading: schemeLoading,
    getStadiumAreaTimeRangeList,
    columns: priceColumns,
    records: priceRecords,
  } = useStadiumPriceSchemeApi()

  const [visible, setVisible] = useState(false)
  const [planId, setPlanId] = useState<number>()

  useEffect(() => {
    if (visible && info.venueId) {
      getStadiumAreaTimeRangeList({ venueId: info.venueId, planId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, info.venueId, planId])

  const antdPriceColumns = useMemo(() => {
    return priceColumns.map((item) => ({
      key: item.field,
      title: item.title,
      width: item.width,
    }))
  }, [priceColumns])

  const [schemeColumns] = useColumn({
    _columns: fifthColumns,
    actions: ['overview'],
    admin: true,
    width: 140,
    fixed: 'right',
    onClick: (_, record: (typeof schemePages)[0]) => {
      setVisible(true)
      setPlanId(record.planId)
    },
  })

  return (
    <Layout title="场馆详情">
      <div style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}>
        <SubTitle style={{ marginBottom: 20, fontSize: 16 }}>基本信息</SubTitle>
        <Descriptions>
          {infoColumns.map((item) => (
            <Descriptions.Item key={item.key} label={item.title} span={item.span}>
              {info
                ? item.render
                  ? item.render(info?.[item.key], info, imagePath)
                  : info?.[item.key]
                : '--'}
            </Descriptions.Item>
          ))}
        </Descriptions>
        <SubTitle style={{ margin: '40px 0 20px', fontSize: 16 }}>场地</SubTitle>
        <PageTable
          rowKey="areaId"
          columns={thirdColumns}
          records={areaRecords}
          total={areaTotal}
          loading={areaLoading}
          fetch={getStadiumAreaPages}
        />
        <SubTitle style={{ margin: '20px 0', fontSize: 16 }}>时段</SubTitle>
        <PageTable
          rowKey="timeId"
          columns={fourthColumns}
          records={timeRecords}
          total={timeTotal}
          loading={timeLoading}
          fetch={getStadiumTimeRangePages}
        />
        <SubTitle style={{ margin: '20px 0', fontSize: 16 }}>价格方案</SubTitle>
        <PageTable
          rowKey="planId"
          columns={schemeColumns}
          records={schemePages}
          total={schemeTotal}
          loading={schemeLoading}
          fetch={getStadiumPriceSchemePages}
        />
      </div>
      <Modal
        title="价格明细"
        width={800}
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Table
          rowKey="timeId"
          columns={antdPriceColumns}
          dataSource={priceRecords}
          pagination={false}
          scrollY={300}
          scrollX="100%"
        />
      </Modal>
    </Layout>
  )
}
export default StadiumDetail
