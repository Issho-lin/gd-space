/*
 * @Author: liuyue
 * @Date: 2022-04-06 09:11:02
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-10 12:01:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'mediaName',
    title: '事件名称',
    ellipsis: true,
  },
  {
    key: 'mediaTypeName',
    title: '事件分类',
    ellipsis: true,
  },
  {
    key: 'mediaInfo',
    title: '事件等级',
    ellipsis: true,
  },
]

export const leftFormData = [
  {
    key: 1,
    field: 'INPUT',
    label: '分类名称',
    name: 'fristName',
    rules: [{ required: true }],
    props: {
      maxLength: 30,
    },
  },
]

export const rightFormData = [
  {
    key: 1,
    field: 'SELECT',
    label: '事件分类',
    name: 'fristName',
    rules: [{ required: true }],
  },
  {
    key: 2,
    field: 'INPUT',
    label: '事件名称',
    name: 'secondName',
    rules: [{ required: true }],
    props: {
      maxLength: 30,
    },
  },
  {
    key: 3,
    field: 'SELECT',
    label: '事件等级',
    name: 'standDesc',
    rules: [{ required: true }],
  },
  {
    key: 3,
    field: 'TEXTAREA',
    label: '备注',
    name: 'standDesc',
    props: {
      rows: 4,
      maxLength: 200,
    },
  },
]
