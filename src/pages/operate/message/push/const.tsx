import { generateMapToOptions } from '@/utils/tool'

export const PROVIDER_TYPE_MAP = new Map([
  ['aliyun', '阿里云'],
  ['jiguang', '极光'],
])

export const PROVIDER_TYPE_OPTIONS = generateMapToOptions(PROVIDER_TYPE_MAP)

export const _columns = [
  {
    key: 'name',
    title: '账号名称',
  },
  {
    key: 'type',
    title: '服务商类型',
    render: (v: string) => PROVIDER_TYPE_MAP.get(v) ?? '--',
  },
  // {
  //   key: 3,
  //   title: '区号',
  // },
  {
    key: 'remark',
    title: '描述',
  },
]
