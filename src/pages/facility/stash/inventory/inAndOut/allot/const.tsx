import { generateMapToOptions } from '@/utils/tool'
import { InputNumber } from 'antd'

export const STATUS_MAP = new Map([
  [0, '待审核'],
  [1, '已完成'],
  [2, '不通过'],
  [3, '排队中'],
  [4, '已取消'],
])

export const STATUS_OPTIONS = generateMapToOptions(STATUS_MAP)

export const _columns = [
  {
    key: 'outStorehouseName',
    title: '调出仓库',
  },
  {
    key: 'inStorehouseName',
    title: '调入仓库',
  },
  {
    key: 'allocationDate',
    title: '调拨日期',
  },
  {
    key: 'sum',
    title: '物料总金额',
  },
  {
    key: 'materialTotal',
    title: '物料总数量',
  },
  {
    key: 'createByName',
    title: '制单人',
  },
  {
    key: 'createTime',
    title: '提交时间',
  },
]

export const addColumns = [
  {
    key: 'materialCode',
    title: '物料编码',
  },
  {
    key: 'classificationName',
    title: '物料分类',
  },
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitName',
    title: '单位',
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
      key: 'classificationName',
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
      key: 'stockAmount',
      title: '库存单价（元）',
      ellipsis: true,
    },
    {
      key: 'salesUnitPrice',
      title: '建议销售价（元）',
      ellipsis: true,
    },
    {
      key: 'stockQty',
      title: '当前可用库存',
      ellipsis: true,
    },
    {
      key: 'applyAllocationQty',
      title: (
        <span>
          申请数量 <i style={{ color: 'red' }}>*</i>
        </span>
      ),
      render: (text: number, record: any) => {
        return (
          <InputNumber
            value={text}
            onChange={(e) => inventoryNumChange(e ?? 0, record, 'applyAllocationQty')}
            style={{ width: 90 }}
            type="number"
            max={+record.stockQty}
            min={1}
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
    key: 'isConsumables',
    title: '易耗品',
    render: (v: number) => (typeof v === 'number' ? (v === 1 ? '是' : '否') : '--'),
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'allocationAmount',
    title: '出库单价(元)',
  },
  {
    key: '1',
    title: '建议销售价(元)',
  },
  {
    key: 'applyAllocationQty',
    title: '申请调拨数量',
  },
  {
    key: 'allocationQty',
    title: '调拨数量',
  },
]

export function useApprovalColumns(inventoryNumChange: any) {
  return [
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
      key: 'isConsumables',
      title: '易耗品',
      render: (v: number) => (typeof v === 'number' ? (v === 1 ? '是' : '否') : '--'),
    },
    {
      key: 'materialSpecs',
      title: '规格',
    },
    {
      key: 'unitName',
      title: '单位',
    },
    {
      key: 'brand',
      title: '品牌',
    },
    {
      key: 'allocationAmount',
      title: '出库单价(元)',
    },
    {
      key: '1',
      title: '建议销售价(元)',
    },
    {
      key: 'applyAllocationQty',
      title: '申请调拨数量',
    },
    {
      key: 'allocationQty',
      title: (
        <span>
          调拨数量 <i style={{ color: 'red' }}>*</i>
        </span>
      ),
      render: (text: number, record: any) => {
        return (
          <InputNumber
            value={text}
            onChange={(e) => inventoryNumChange(e ?? 0, record, 'allocationQty')}
            style={{ width: 90 }}
            type="number"
            max={record.applyAllocationQty}
            min={0}
          />
        )
      },
    },
  ]
}
