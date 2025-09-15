import { generateMapToOptions } from '@/utils/tool'
import { Tag } from 'antd'

export const AssetTagMap = new Map([
  [1, '系统'],
  [2, '品类'],
  [3, '其他'],
])

export const AssetTagColorMap = new Map([
  [1, 'blue'],
  [2, 'yellow'],
  [3, 'default'],
])

export const AssetPropertyMap = new Map([
  [1, '重要'],
  [2, '一般'],
  [3, '其他'],
])

export const AssetPropertyColorMap = new Map([
  [1, '#FF4D4F'],
  [2, '#1890FF'],
  [3, '#FAAD14'],
])

export const AssetTagOptions = generateMapToOptions(AssetTagMap)
export const AssetPropertyOptions = generateMapToOptions(AssetPropertyMap)

export const _columns = [
  {
    key: 'label',
    title: '设备资产分类',
  },
  {
    key: 'assetTag',
    title: '分类属性',
    render: (v: number) => {
      return <Tag color={AssetTagColorMap.get(v)}>{AssetTagMap.get(v)}</Tag>
    },
  },
  {
    key: 'assetProperty',
    title: '资产属性',
    render: (v: number) => {
      return <Tag color={AssetPropertyColorMap.get(v)}>{AssetPropertyMap.get(v)}</Tag>
    },
  },
]

export const dataSources = [
  {
    key: '1',
    label: '设备资产分类',
    assetTagName: '分类属性',
    assetPropertyName: '资产属性',
  },
  {
    key: '2',
    label: '设备资产分类',
    assetTagName: '分类属性',
    assetPropertyName: '资产属性',
  },
  {
    key: '3',
    label: '设备资产分类',
    assetTagName: '分类属性',
    assetPropertyName: '资产属性',
  },
  {
    key: '4',
    label: '设备资产分类',
    assetTagName: '分类属性',
    assetPropertyName: '资产属性',
  },
]

export const formColumns = [
  {
    key: 'name',
    title: '字段名称',
  },
  {
    key: 'typeName',
    title: '字段类型',
  },
  // {
  //   key: 'isNull',
  //   title: '是否必填',
  //   render: (v: number) => <Switch checked={v === 1}/>,
  // },
]

export const formDataSource = [
  {
    key: '1',
    label: '字段名称',
    type: '字段类型',
  },
  {
    key: '2',
    label: '字段名称',
    type: '字段类型',
  },
  {
    key: '3',
    label: '字段名称',
    type: '字段类型',
  },
]
