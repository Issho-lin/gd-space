/*
 * @Author: linqibin
 * @Date: 2021-12-07 14:56:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 15:10:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const filterFormData = [
  {
    key: '1',
    field: 'DATEPICKER.RANGE',
    name: 'time',
    label: '',
    style: {
      width: 276,
    },
    props: {
      placeholder: ['开始时间', '结束时间'],
    },
  },
  // {
  //   key: '2',
  //   field: 'INPUT',
  //   name: 'module',
  //   label: '模块',
  //   style: {
  //     width: 160,
  //   },
  // },
  // {
  //   key: '3',
  //   field: 'INPUT',
  //   name: 'creatorName',
  //   label: '操作人',
  //   style: {
  //     width: 160,
  //   },
  // },
]

export const _columns = [
  {
    key: 'createTime',
    title: '记录时间',
  },
  {
    key: 'ip',
    title: '访问IP',
  },
  {
    key: 'module',
    title: '模块',
  },
  {
    key: 'remarks',
    title: '操作事项',
  },
  {
    key: 'creatorName',
    title: '操作人',
  },
]

export const formData = [
  {
    key: '1',
    field: 'TEXTAREA',
    name: 'request',
    label: 'request',
    props: {
      rows: 8,
      disabled: true,
      placeholder: '',
      className: 'input_text',
    },
    style: {
      cursor: 'text',
      backgroundColor: 'transparent',
      // color: '#3B3939',
    },
  },
  {
    key: '2',
    field: 'TEXTAREA',
    name: 'response',
    label: 'response',
    props: {
      rows: 8,
      disabled: true,
      placeholder: '',
      className: 'input_text',
    },
    style: {
      cursor: 'text',
      backgroundColor: 'transparent',
      // color: '#3B3939',
    },
  },
]
