/*
 * @Author: linqibin
 * @Date: 2024-01-23 10:12:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 09:48:30
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { TdStatusSpan } from '@components'
import dayjs from 'dayjs'

export const TYPE_CODE_MAP = new Map([
  [1, '启用'],
  [0, '禁用'],
])

export const _columns = [
  {
    key: 'categoryName',
    title: '产品大类',
  },
  {
    key: 'subCategoryName',
    title: '产品小类',
  },
  {
    key: 'typeName',
    title: '设备类型',
  },
  {
    key: 'typeCode',
    title: '设备类型编码',
  },
  {
    key: 'remarks',
    title: '备注',
    ellipsis: true,
  },
  {
    key: 'typeStatus',
    title: '状态',
    render: (v: number) => <TdStatusSpan status={v}>{/* {TYPE_CODE_MAP.get(v)} */}</TdStatusSpan>,
  },
  {
    key: 'updateTime',
    title: '最后更新时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
