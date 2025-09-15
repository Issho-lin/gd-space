/*
 * @Author: linqibin
 * @Date: 2021-12-21 15:50:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 11:48:39
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'serviceName',
    title: '接口名称',
    ellipsis: true,
  },
  {
    key: 'serviceUrl',
    title: 'API地址',
    ellipsis: true,
  },
  {
    key: 'reqStatus',
    title: '服务状态',
    render: (status: number) => {
      return (
        <span style={{ color: status ? '#3B3939' : '#FA1313' }}>{status ? '正常' : '异常'}</span>
      )
    },
  },
  {
    key: 'ratio',
    title: '请求数/异常数',
    render: (_text: string, record: any) => {
      return `${record.reqTotal}/${record.errorTotal}`
    },
  },
  {
    key: 'lastNormalTime',
    title: '上次正常连接时间',
  },
]

export const formData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'serviceName',
    label: '接口名称',
    isText: true,
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'serviceUrl',
    label: 'API地址',
    isText: true,
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'respTime',
    label: '耗时',
    isText: true,
  },
  {
    key: '4',
    field: 'INPUT',
    name: 'httpStatus',
    label: '异常状态',
    isText: true,
  },
  {
    key: '5',
    field: 'INPUT',
    name: 'httpError',
    label: '说明',
    isText: true,
  },
  // {
  //   key: '6',
  //   field: 'INPUT',
  //   name: ''
  // }
]

export const exceptionColumns = [
  {
    key: 'serviceName',
    title: '接口名称',
    ellipsis: true,
    width: 160,
  },
  {
    key: 'serviceUrl',
    title: 'API地址',
    ellipsis: true,
  },
  {
    key: 'respTime',
    title: '耗时（毫秒）',
    width: 120,
  },
  {
    key: 'httpStatus',
    title: '异常状态',
    width: 120,
    render: (text: string) => <span style={{ color: 'red' }}>{text}</span>,
  },
  {
    key: 'httpError',
    title: '说明',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '创建时间',
    width: 180,
  },
]
