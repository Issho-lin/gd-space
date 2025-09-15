/*
 * @Author: linqibin
 * @Date: 2021-11-30 10:14:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-11 14:59:52
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// import { buttonSource } from '@/assets/define/const'
import { TdStatusSpan } from '@/components'

export const _formData = [
  {
    key: '2',
    field: 'INPUT',
    name: 'resName',
    label: '菜单名称',
    rules: [{ required: true }],
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'sort',
    label: '排序',
    rules: [{ required: true }],
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'resUrl',
    label: '菜单地址',
  },
  {
    key: '5',
    field: 'INPUT',
    name: 'resCode',
    label: '菜单编码',
  },
]

export const _columns = [
  {
    key: 'resId',
    title: '菜单ID',
    ellipsis: true,
  },
  {
    key: 'resName',
    title: '菜单名称',
  },
  {
    key: 'sort',
    title: '排序',
    width: 60,
  },
  {
    key: 'parentId',
    title: '上级菜单ID',
    ellipsis: true,
  },
  {
    key: 'parentName',
    title: '上级菜单名称',
  },
  {
    key: 'status',
    title: '状态',
    render: (status: number) => {
      return <TdStatusSpan status={status} />
    },
  },
]

export enum PLATFORM {
  'WEB' = 1,
  'APP' = 2,
  'APPLET' = 3,
}

export const PLATFORM_OPTIONS = [
  { value: PLATFORM.WEB, label: 'Web端' },
  { value: PLATFORM.APP, label: 'App端' },
  { value: PLATFORM.APPLET, label: '小程序' },
]
