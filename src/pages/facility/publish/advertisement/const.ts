import { generateMapToOptions } from '@/utils/tool'

export enum CONTENT_TYPE {
  PICTURE = 0,
  VIDEO = 1,
  ARTICLE = 2,
}

export const CONTENT_TYPE_MAP = new Map([
  [CONTENT_TYPE.PICTURE, '图片'],
  [CONTENT_TYPE.VIDEO, '视频'],
])

export const CONTENT_TYPE_OPTIONS = generateMapToOptions(CONTENT_TYPE_MAP)

export enum LINK_TYPE {
  NONE = 0,
  URL = 1,
}

export const LINK_TYPE_MAP = new Map([
  [LINK_TYPE.NONE, '无跳转'],
  [LINK_TYPE.URL, 'Url地址'],
])

export const LINK_TYPE_OPTIONS = generateMapToOptions(LINK_TYPE_MAP)

export const PUB_LOCATION_MAP = new Map([[0, '移动端（客户端）']])

export const PUB_STATUS_MAP = new Map([
  [0, '已下架'],
  [1, '已上架'],
])

export const _columns = [
  { key: 'projectName', title: '所属项目', ellipsis: true },
  { key: 'title', title: '标题', ellipsis: true },
  { key: 'pubLocation', title: '发布位置', render: (v: number) => PUB_LOCATION_MAP.get(v) ?? '--' },
  { key: 'status', title: '上架状态', render: (v: number) => PUB_STATUS_MAP.get(v) ?? '--' },
]
