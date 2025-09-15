/*
 * @Author: linqibin
 * @Date: 2024-01-22 15:40:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 08:48:14
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const UPFATE_TYPE_MAP = new Map([
  [0, '正常更新'],
  [1, '强制更新'],
])

export const ISSUE_STATUE_MAP = new Map([
  [0, '待发布'],
  [1, '已发布'],
  [2, '历史发布'],
])

export const APP_TYPE_MAP = new Map([
  ['ios', 'iOS'],
  ['android', 'android'],
])

export const UPFATE_TYPE_OPTIONS = generateMapToOptions(UPFATE_TYPE_MAP)
export const ISSUE_STATUE_OPTIONS = generateMapToOptions(ISSUE_STATUE_MAP)
export const APP_TYPE_OPTIONS = generateMapToOptions(APP_TYPE_MAP)

export const _columns = [
  {
    key: 'appType',
    title: '系统类型',
  },
  {
    key: 'versionName',
    title: '版本名称',
  },
  {
    key: 'versionNumber',
    title: '版本号',
  },
  {
    key: 'details',
    title: '更新内容',
    ellipsis: true,
  },
  {
    key: 'updateType',
    title: '更新类型',
    render: (v: number) => UPFATE_TYPE_MAP.get(v),
  },
  {
    key: 'issueStatus',
    title: '发布状态',
    render: (v: number) => ISSUE_STATUE_MAP.get(v),
  },
  {
    key: 'createTime',
    title: '创建时间',
  },
]
