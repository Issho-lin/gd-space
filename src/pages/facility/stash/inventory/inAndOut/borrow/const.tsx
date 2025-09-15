import { generateMapToOptions } from '@/utils/tool'
import { InputNumber } from 'antd'

export const _columns = [
  {
    key: 'borrowTypeName',
    title: '类型',
  },
  {
    key: 'materialTotal',
    title: '物料总数量',
  },
  {
    key: 'creatorName',
    title: '制单人',
  },
  {
    key: 'applyerName',
    title: '申请人',
  },
  {
    key: 'createTime',
    title: '提交时间',
  },
  {
    key: 'remark',
    title: '详细描述',
  },
]

export const STATUS_MAP = new Map([
  [1, '待审核'],
  [2, '已完成'],
  [3, '不通过'],
  [4, '排队中'],
  [5, '已取消'],
])

export const STATUS_OPTIONS = generateMapToOptions(STATUS_MAP)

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
      key: 'applyQty',
      title: (
        <span>
          申请数量 <i style={{ color: 'red' }}>*</i>
        </span>
      ),
      render: (text: number, record: any) => {
        return (
          <InputNumber
            value={text}
            onChange={(e) => inventoryNumChange(e, record, 'applyQty')}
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
  },
  {
    key: 'stockQty',
    title: '可用库存',
  },
  {
    key: 'stockAmount',
    title: '出库单价（元）',
    ellipsis: true,
  },
  {
    key: 'salesUnitPrice',
    title: '建议销售价（元）',
    ellipsis: true,
  },
  {
    key: 'applyQty',
    title: '申请数量',
  },
  {
    key: 'applyQty',
    title: '借用数量',
  },
]
