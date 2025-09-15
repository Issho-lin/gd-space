/*
 * @Author: liuyue
 * @Date: 2022-04-06 09:11:02
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-10 12:01:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const topFormData = [
  {
    key: 1,
    field: 'INPUT',
    label: '管理分类',
    name: 'standName',
    rules: [{ required: true }],
  },
]

export const leftFormData = [
  {
    key: 1,
    field: 'TEXT',
    label: '管理分类',
    name: 'fristName',
    rules: [{ required: false }],
  },
  {
    key: 2,
    field: 'INPUT',
    label: '场景',
    name: 'standName',
    rules: [{ required: true }],
  },
]

export const rightFormData = [
  {
    key: 1,
    field: 'TEXT',
    label: '管理分类',
    name: 'fristName',
    rules: [{ required: false }],
  },
  {
    key: 2,
    field: 'TEXT',
    label: '场景',
    name: 'secondName',
    rules: [{ required: false }],
  },
  {
    key: 3,
    field: 'TEXTAREA',
    label: '稽查标准',
    name: 'standDesc',
    rules: [{ required: true }],
  },
]
