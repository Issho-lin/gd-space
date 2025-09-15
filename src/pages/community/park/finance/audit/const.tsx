/*
 * @Author: linqibin
 * @Date: 2022-02-25 09:29:07
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-16 08:48:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'operatorName',
    title: '操作人',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'dayTime',
    title: '统计时间',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'onlineAmount',
    title: '财务收款金额',
    ellipsis: true,
    width: 110,
  },
  {
    key: 'differenceAmount',
    title: '应交金额',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'repairAmount',
    title: '实交金额',
    ellipsis: true,
    width: 100,
  },
  // {
  //   key: 'auditUserName',
  //   title: '稽核人',
  // },
  // {
  //   key: 'auditTime',
  //   title: '稽核时间',
  // },
]

export const filtersOptions = [
  {
    value: 1,
    label: '已稽核',
  },
  {
    value: 0,
    label: '未稽核',
  },
]

export const detailFormData = [
  {
    key: 1,
    name: 'operatorName',
    label: '收费人',
    span: 6,
  },
  {
    key: 2,
    name: 'projectName',
    label: '项目名称',
    span: 6,
  },
  {
    key: 3,
    name: 'dayTime',
    label: '统计日期',
    span: 6,
  },
  {
    key: 4,
    name: 'tranAmount',
    label: '应收金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 5,
    name: 'deductedAmount',
    label: '优惠金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 6,
    name: 'cashAmount',
    label: '实收金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 7,
    name: 'onlineAmount',
    label: '财务收款金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 8,
    name: 'differenceAmount',
    label: '应交金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 9,
    name: 'repairAmount',
    label: '实交金额',
    span: 6,
    prefix: '￥',
  },
  {
    key: 10,
    name: 'auditStatusName',
    label: '状态',
    span: 6,
  },
  {
    key: 11,
    name: 'auditUserName',
    label: '稽核人',
    span: 6,
  },
  {
    key: 12,
    name: 'auditTime',
    label: '稽核时间',
    span: 6,
  },
]

export const cardDetailColumns = [
  {
    key: 'createTime',
    title: '开卡时间',
  },
  {
    key: 'parkingCardId',
    title: '卡id',
  },
  {
    key: 'userName',
    title: '车主姓名',
  },
  {
    key: 'packageName',
    title: '套餐名称',
  },
  {
    key: 'tranAmount',
    title: '应付金额',
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
  },
  {
    key: 'cashAmount',
    title: '实付金额',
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

export const tempDetailColumns = [
  {
    key: 'outTime',
    title: '出场时间',
    width: 160,
  },
  {
    key: 'plate',
    title: '车牌号码',
    width: 110,
  },
  {
    key: 'outLaneName',
    title: '出场车道',
    width: 220,
    ellipsis: true,
  },
  {
    key: 'parkName',
    title: '车场名称',
    width: 160,
    ellipsis: true,
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    width: 100,
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    width: 100,
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    width: 100,
  },
  {
    key: 'payTypeName',
    title: '支付方式',
    width: 100,
  },
  {
    key: 'createUserName',
    title: '操作人',
    width: 100,
    ellipsis: true,
    // fixed: 'right'
  },
]

export const auditFormData = [
  {
    key: 1,
    field: 'TEXT',
    name: 'dayTime',
    label: '统计时间',
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'tranAmount',
    label: '应收金额',
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'deductedAmount',
    label: '优惠金额',
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'cashAmount',
    label: '实收金额',
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'differenceAmount',
    label: '不平差额',
    style: { color: '#EA5532' },
  },
  // {
  //   key: 6,
  //   field: 'INPUT',
  //   name: 'repairAmount',
  //   label: '追缴金额',
  //   rules: [{ required: true }],
  // },
]
