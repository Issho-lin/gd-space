import { generateMapToOptions } from '@/utils/tool'
import { InputNumber } from 'antd'
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'storehouseName',
    title: '出库仓库',
  },
  {
    key: 'materialTotal',
    title: '物料总数量',
  },
  {
    key: 'creatorName',
    title: '申请人',
  },
  {
    key: 'approverName',
    title: '审核人',
  },
  {
    key: 'createTime',
    title: '提交时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]

export const STATUS_MAP = new Map([
  [0, '草稿'],
  [1, '待审核'],
  [2, '已完成'],
  [3, '不通过'],
  [4, '排队中'],
])

export const STATUS_OPTIONS = generateMapToOptions(STATUS_MAP)

export const addColumns = [
  {
    key: 'materialCode',
    title: '物料编码',
  },
  {
    key: 'materialClassificationName',
    title: '物料分类',
    ellipsis: true,
  },
  {
    key: 'materialName',
    title: '物料名称',
    ellipsis: true,
  },
  {
    key: 'materialSpecs',
    title: '规格',
    ellipsis: true,
  },
  {
    key: 'unitName',
    title: '单位',
    width: 80,
  },
  {
    key: 'brand',
    title: '品牌',
  },
]

export function useInAddColumns(inventoryNumChange: any) {
  return [
    {
      key: 'materialCode',
      title: '物料编码',
      ellipsis: true,
    },
    {
      key: 'materialClassificationName',
      title: '物料分类',
      ellipsis: true,
    },
    {
      key: 'materialName',
      title: '物料名称',
      ellipsis: true,
    },
    {
      key: 'materialSpecs',
      title: '规格',
      ellipsis: true,
    },
    {
      key: 'unitName',
      title: '单位',
      ellipsis: true,
    },
    {
      key: 'brand',
      title: '品牌',
      ellipsis: true,
    },
    {
      key: 'stockUnitPrice',
      title: '出库单价（元）',
      ellipsis: true,
    },
    {
      key: 'salesUnitPrice',
      title: '建议销售价（元）',
      ellipsis: true,
    },
    {
      key: 'storeLocation',
      title: '库位',
      ellipsis: true,
    },
    {
      key: 'stockQty',
      title: '可用库存',
      ellipsis: true,
    },
    {
      key: 'scrapQty',
      title: (
        <span>
          报废数量 <i style={{ color: 'red' }}>*</i>
        </span>
      ),
      render: (text: number, record: { stockQty: number }) => {
        return (
          <InputNumber
            value={text}
            onChange={(e) => inventoryNumChange(e ?? 0, record, 'scrapQty')}
            style={{ width: 90 }}
            type="number"
            max={+record.stockQty}
            min={0}
          />
        )
      },
    },
  ]
}

export const detailColumns = [
  {
    key: 'materialCode',
    title: '物料编码',
  },
  {
    key: 'materialClassificationName',
    title: '物料分类',
  },
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'materialSpecs',
    title: '易耗品',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitOfMeasName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'storeLocation',
    title: '库位',
    ellipsis: true,
  },
  {
    key: 'stockUnitPrice',
    title: '出库单价（元）',
    ellipsis: true,
  },
  {
    key: 'salesUnitPrice',
    title: '建议销售价（元）',
    ellipsis: true,
  },
  {
    key: 'stockQty',
    title: '可用库存',
    ellipsis: true,
  },
  {
    key: 'scrapQty',
    title: '报废数量',
  },
]
