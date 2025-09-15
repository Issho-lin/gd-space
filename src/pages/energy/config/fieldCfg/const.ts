import { fieldMap, initFieldMap } from '@/constans/enery'

export const fieldColumn = [
  {
    key: 'fieldName',
    title: '字段名称',
  },
  {
    key: 'fieldType',
    title: '字段类型',
    render: (v: number) => fieldMap.get(v),
  },
  {
    key: 'initializeType',
    title: '初始化类型',
    render: (v: number) => initFieldMap.get(v),
  },
]
