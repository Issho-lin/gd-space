import { generateMapToOptions } from '@/utils/tool'
import { InputNumber } from 'antd'

export const _columns = [
  {
    key: 'typeName',
    title: '申购类型',
  },
  {
    key: 'applicantName',
    title: '申请人',
  },
  {
    key: 'createTime',
    title: '提交时间',
  },
  {
    key: 'bugTotal',
    title: '申购总数量',
  },
]

export const STATUS_MAP = new Map([
  [0, '待审核'],
  [1, '通过'],
  [2, '不通过'],
  [3, '已取消'],
])

export const STATUS_OPTIONS = generateMapToOptions(STATUS_MAP)

export const APPLY_TYPE_MAP = new Map([
  [1, '应急维修'],
  [2, '计划采购'],
  [3, '常用备库'],
])

export const APPLY_TYPE_OPTIONS = generateMapToOptions(APPLY_TYPE_MAP)

export const addColumns = [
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
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
]

export function useInAddColumns(inventoryChange: any) {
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
            onChange={(e) => inventoryChange(e, record, 'applyQty')}
            style={{ width: 90 }}
            type="number"
            maxLength={4}
            min={1}
          />
        )
      },
    },
    {
      key: 'price',
      title: (
        <span>
          价格 <i style={{ color: 'red' }}>*</i>
        </span>
      ),
      render: (text: number, record: { inventoryQty: number }) => {
        return (
          <InputNumber
            value={text}
            onChange={(e) => inventoryChange(e, record, 'price')}
            style={{ width: 90 }}
            type="number"
            maxLength={4}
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
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'applyQty',
    title: '申请数量',
  },
]

export const detailColumns2 = [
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
  {
    key: 'applyQty',
    title: '申请数量',
  },
]
