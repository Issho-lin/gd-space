/*
 * @Author: linqibin
 * @Date: 2022-02-22 16:32:54
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-16 09:33:06
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 160,
  },
  {
    key: 'dayTime',
    title: '统计时间',
    ellipsis: true,
    width: 250,
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'onlineAmount',
    title: '财务收款金额',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'differenceAmount',
    title: '应交金额',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'repairAmount',
    title: '实交金额',
    ellipsis: true,
    width: 120,
  },
]

export const cardColumns = [
  {
    key: 'createTime',
    title: '开卡时间',
  },
  {
    key: 'parkingCardId',
    title: '卡ID',
  },
  {
    key: 'userName',
    title: '车主姓名',
  },
  {
    key: 'packageName',
    title: '套餐名称',
  },
  // {
  //   key: 'flowNo',
  //   title: '流水号',
  // },
  {
    key: 'tranAmount',
    title: '应收金额',
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    render: (text: string) => <span style={{ color: '#BD6958' }}>{text}</span>,
  },
  {
    key: 'payTypeName',
    title: '支付方式',
  },
  {
    key: 'operatorName',
    title: '操作人',
  },
]

export const abnormalColumns = [
  {
    key: 'plate',
    title: '车牌号',
  },
  {
    key: 'payTime',
    title: '缴费时间',
  },
  {
    key: 'tranAmount',
    title: '应收金额',
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    render: (text: string) => <span style={{ color: '#BD6958' }}>{text}</span>,
  },
  {
    key: 'payTypeName',
    title: '支付方式',
  },
]

export const tempColumns = [
  ...abnormalColumns,
  {
    key: 'operatorName',
    title: '操作端',
  },
]

export const detailFormData = [
  {
    key: 1,
    name: 'projectName',
    label: '项目名称',
    span: 7,
    width: 268,
  },
  {
    key: 3,
    name: 'tranAmount',
    label: '应收金额',
    span: 6,
    width: 244,
    prefix: '￥',
  },
  {
    key: 11,
    name: 'deductedAmount',
    label: '优惠金额',
    span: 5,
    width: 244,
    prefix: '￥',
  },
  {
    key: 4,
    name: 'cashAmount',
    label: '实收金额',
    span: 7,
    width: 244,
    prefix: '￥',
  },
  {
    key: 5,
    name: 'onlineAmount',
    label: '财务收款金额',
    span: 6,
    width: 268,
    prefix: '￥',
  },
  {
    key: 6,
    name: 'differenceAmount',
    label: '应交金额',
    span: 6,
    width: 244,
    prefix: '￥',
  },
  {
    key: 7,
    name: 'repairAmount',
    label: '实交金额',
    span: 5,
    width: 244,
    prefix: '￥',
  },
  {
    key: 8,
    name: 'auditStatusName',
    label: '状态',
    span: 7,
    width: 244,
  },
  {
    key: 9,
    name: 'auditUserName',
    label: '稽核人',
    span: 6,
    width: 268,
  },
  {
    key: 10,
    name: 'auditTime',
    label: '稽核时间',
    span: 7,
    width: 244,
  },
  {
    key: 2,
    name: 'dayTime',
    label: '统计时间',
    span: 6,
    width: 488,
  },
]

export const ConfirmFormData = [
  {
    key: 1,
    field: 'TEXT',
    label: '稽核对象',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '统计时间',
    name: 'dayTime',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '应收金额',
    name: 'tranAmount',
    props: {
      prefix: '￥',
    },
  },
  {
    key: 4,
    field: 'TEXT',
    label: '实收金额',
    name: 'cashAmount',
    props: {
      prefix: '￥',
    },
  },
  {
    key: 5,
    field: 'TEXT',
    label: '财务收款金额',
    name: 'onlineAmount',
    props: {
      prefix: '￥',
    },
  },
  {
    key: 6,
    field: 'TEXT',
    label: '应交金额',
    name: 'differenceAmount',
    props: {
      prefix: '￥',
    },
  },
]

export const DetailColumns = [
  {
    key: 'cardAmount',
    title: '月卡收入',
  },
  {
    key: 'temporaryAmount',
    title: '临停收入',
  },
  {
    key: 'errorAmount',
    title: '异常收入',
  },
]
