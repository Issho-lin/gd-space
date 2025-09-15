import { PreviewImg } from '@components'
import { Badge, Space, Typography } from 'antd'
import dayjs from 'dayjs'

export const ORDER_STATUS_MAP = new Map([
  ['pending_payment', '待付款'],
  ['cancelled', '已取消'],
  ['refunded', '已退款'],
  ['refunding', '退款中'],
  ['pending_use', '待使用'],
  ['completed', '已完成'],
])

export const ORDER_STATUS_BADGE_MAP = new Map([
  ['pending_payment', 'processing'],
  ['pending_use', 'success'],
  ['cancelled', 'default'],
  ['refunding', 'warning'],
  ['refunded', 'default'],
  ['completed', 'default'],
])

export const _columns = [
  { key: 'projectName', title: '所属项目', ellipsis: true },
  { key: 'venueName', title: '场馆名称', ellipsis: true },
  {
    key: 'createTime',
    title: '下单时间',
    render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  { key: 'orderId', title: '订单编号', ellipsis: true },
  { key: 'userMobile', title: '客户手机号' },
  { key: 'orderAmount', title: '订单金额（¥）' },
  { key: 'refundAmount', title: '退款金额（¥）' },
  { key: 'orderTime', title: '预定日期' },
  {
    key: 'payStatus',
    title: '交易状态',
    render: (v: string) => (
      <Badge text={ORDER_STATUS_MAP.get(v)} status={ORDER_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
]

export const orderInfoColumns = [
  { key: 'orderId', title: '订单号' },
  { key: 'userMobile', title: '手机号' },
  {
    key: 'payStatus',
    title: '状态',
    render: (v: string) => (
      <Badge text={ORDER_STATUS_MAP.get(v)} status={ORDER_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
  { key: 'orderAmount', title: '订单金额', render: (v: string) => `¥ ${v}` },
]

export const refundInfoColumns = [
  { key: 'orderId', title: '订单号' },
  { key: 'userMobile', title: '手机号' },
  {
    key: 'payStatus',
    title: '状态',
    render: (v: string) => (
      <Badge text={ORDER_STATUS_MAP.get(v)} status={ORDER_STATUS_BADGE_MAP.get(v) as any} />
    ),
  },
  { key: 'refundAmount', title: '退款金额', render: (v: string) => `¥ ${v}` },
  { key: 'refundReason', title: '退款原因', span: 24 },
  {
    key: 'refundVoucher',
    title: '退款凭证',
    span: 24,
    render: (v: string, imagePath: string) => {
      if (!v) {
        return '--'
      }
      const imageList = v.split(',')
      return (
        <Space>
          {imageList.map((item) => (
            <PreviewImg key={item} src={imagePath + item} />
          ))}
        </Space>
      )
    },
  },
]

export const orderDetailRecords = [
  {
    '1': '2024-10-23',
    '2': '普通1号场',
    '3': '09:00 - 10:00',
    '4': '¥50',
    '5': '1',
  },
  {
    '1': '2024-10-23',
    '2': '普通2号场',
    '3': '09:00 - 10:00',
    '4': '¥50',
    '5': '1',
  },
  {
    '1': '2024-10-23',
    '2': '普通3号场',
    '3': '09:00 - 10:00',
    '4': '¥50',
    '5': '1',
  },
  {
    '1': '2024-10-23',
    '2': '普通4号场',
    '3': '09:00 - 10:00',
    '4': '¥50',
    '5': '1',
  },
]

export const orderDetailColumns = [
  {
    key: 'orderTime',
    title: '预定日期',
    onCell: () => {
      return { rowSpan: 1 }
    },
  },
  { key: 'areaName', title: '场地' },
  { key: 'timeInterval', title: '时段' },
  { key: 'timePrice', title: '单价', render: (v: string) => `¥ ${v}` },
  { key: 'count', title: '数量' },
  {
    key: 'orderAmount',
    title: '订单金额',
    onCell: (_, index) => {
      if (index === 0) {
        return { rowSpan: 100 }
      }
      return { rowSpan: 0 }
    },
    render: (_, record: any) => {
      console.log(record)
      return (
        <Space direction="vertical">
          <div>
            订单总额： <Typography.Text type="danger">¥ {record.orderAmount}</Typography.Text>{' '}
          </div>
          {record.payStatus === 'pending_payment' || record.payStatus === 'cancelled' ? (
            <div>
              应付款金额：<Typography.Text type="warning">¥ {record.orderAmount}</Typography.Text>{' '}
            </div>
          ) : (
            <div>
              实付金额： <Typography.Text type="success">¥ {record.cashAmount}</Typography.Text>{' '}
            </div>
          )}
        </Space>
      )
    },
  },
]
