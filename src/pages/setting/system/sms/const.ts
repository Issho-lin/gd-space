/*
 * @Author: linqibin
 * @Date: 2021-12-17 15:06:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 15:12:04
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Regs } from '@/utils/check'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'msgName',
    title: '短信名称',
    ellipsis: true,
  },
  {
    key: 'msgTotal',
    title: '剩余数量',
    ellipsis: true,
  },
  {
    key: 'msgUsed',
    title: '已使用数量',
    ellipsis: true,
  },
  {
    key: 'dayLimit',
    title: '每日上限',
    ellipsis: true,
  },
  {
    key: 'tradeName',
    title: '厂商名称',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '创建时间',
    ellipsis: true,
  },
]

export const filterFormData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'projectName',
    label: '项目名称',
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'msgName',
    label: '短信名称',
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'tradeName',
    label: '服务商',
  },
]

export const buildFormData = (data: { projectOptions: OptionsType[]; isEdit: boolean }) => {
  return [
    {
      key: '1',
      field: 'SELECT',
      name: 'projectId',
      label: '项目名称',
      rules: [{ required: true, message: '请选择项目名称' }],
      options: data?.projectOptions,
      isText: data.isEdit,
      itemStyle: {
        display: data.isEdit ? 'none' : 'block',
      },
    },
    {
      key: '6',
      field: 'TEXT',
      name: 'projectName',
      label: '项目名称',
      itemStyle: {
        display: data.isEdit ? 'block' : 'none',
      },
    },
    {
      key: '2',
      field: 'INPUT',
      name: 'tradeName',
      label: '厂商名称',
      rules: [{ required: true }],
      // options: []
    },
    {
      key: '3',
      field: 'INPUT',
      name: 'msgName',
      label: '短信名称',
      rules: [{ required: true }],
    },
    {
      key: '4',
      field: 'INPUT',
      name: 'dayLimit',
      label: '每日上限',
      rules: [{ pattern: Regs.number, message: '请输入正整数' }],
    },
    {
      key: '5',
      field: 'INPUT',
      name: 'msgTotal',
      label: '剩余数量',
      rules: [{ pattern: Regs.number, message: '请输入正整数' }],
    },
  ]
}
