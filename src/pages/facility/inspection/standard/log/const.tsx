import { generateMapToOptions } from '@/utils/tool'
export const inputTypeOptions = [
  {
    value: 1,
    label: '判断',
  },
  {
    value: 2,
    label: '数值',
  },
  {
    value: 3,
    label: '文本',
  },
  {
    value: 4,
    label: '拍图',
  },
]
export const isOnlineOptions = [
  {
    value: 1,
    label: '线上巡检',
  },
  {
    value: 2,
    label: '线下巡检',
  },
]
export const OPERTAION_MAP = new Map([
  ['add', '新增'],
  ['modify', '编辑'],
  ['delete', '删除'],
])
export const OPERTAION_OPTIONS = generateMapToOptions(OPERTAION_MAP)

export const _columns = [
  {
    key: 'operationPage',
    title: '操作页面',
    ellipsis: true,
  },
  {
    key: 'operationType',
    title: '操作类型',
    ellipsis: true,
    render: (t: string) => OPERTAION_MAP.get(t),
  },
  // {
  //   key: 'before',
  //   title: '调整前',
  //   ellipsis: true,
  //   render: (text: string, item: InspectionStd.ResInspectionRecordList) => (
  //     <Status item={item.updateContentJson} target={'afterValue'} />
  //   ),
  // },
  // {
  //   key: 'after',
  //   title: '调整后',
  //   ellipsis: true,
  //   render: (text: string, item: InspectionStd.ResInspectionRecordList) => (
  //     <Status item={item.updateContentJson} target={'beforeValue'} />
  //   ),
  // },
  {
    key: 'creatorName',
    title: '操作人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '操作时间',
    ellipsis: true,
  },
]
