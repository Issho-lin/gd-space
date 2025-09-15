/*
 * @Author: linqibin
 * @Date: 2024-06-21 09:30:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-24 18:10:47
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
import { PUB_STATUS_MAP } from '../advertisement/const'

export const _columns = [
  { key: 'title', title: '标题', ellipsis: true },
  { key: 'tagName', title: '标签', ellipsis: true },
  { key: 'pubDesc', title: '简短描述', ellipsis: true },
  { key: 'status', title: '上架状态', render: (v: number) => PUB_STATUS_MAP.get(v) ?? '--' },
]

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
