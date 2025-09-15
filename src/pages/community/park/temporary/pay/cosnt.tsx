/*
 * @Author: liuyue
 * @Date: 2022-04-12 09:00:12
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-16 17:43:04
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { TdWithCopy } from '@/components'

import weChat from '@/assets/img/community/park/weChat.png'
import alipay from '@/assets/img/community/park/alipay.png'
import cash from '@/assets/img/community/park/cash.png'
export const payIcon = {
  1: weChat,
  2: alipay,
  3: cash,
  4: '',
}
export const column = [
  {
    key: 'projectName',
    title: '项目名称',
    width: 140,
    ellipsis: true,
  },
  {
    key: 'plate',
    title: '车牌号',
    ellipsis: true,
    width: 120,
    render: (text: string) => {
      const plate = text.toLocaleUpperCase()
      return plate
    },
  },
  {
    key: 'payTime',
    title: '缴费时间',
    width: 180,
    ellipsis: true,
  },
  {
    key: 'tranId',
    title: '流水号',
    width: 280,
    ellipsis: true,
    render: (_text: string) => {
      return _text || '--'
    },
  },
  {
    key: 'parkName',
    title: '车场名称',
    width: 140,
    ellipsis: true,
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    width: 100,
    ellipsis: true,
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    width: 100,
    ellipsis: true,
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    width: 110,
    ellipsis: true,
    render: (text: string) => {
      const amount = text ? parseFloat(text).toFixed(2) : '0.00'
      return (
        <span style={{ fontFamily: 'PingFangSC-Semibold, PingFang SC', fontWeight: '600' }}>
          {amount}
        </span>
      )
    },
  },
  {
    key: 'payType',
    title: '支付方式',
    width: 110,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { payType, payTypeName } = record

      return (
        <TdWithCopy padding={32}>
          {payType === 4 ? (
            '其他'
          ) : (
            <img
              src={payIcon[payType]}
              alt=""
              width={23}
              height={23}
              style={{ verticalAlign: 'top' }}
            />
          )}
          {payType === 4 ? '' : ' ' + payTypeName}
        </TdWithCopy>
      )
    },
  },
  {
    key: 'operatorName',
    title: '操作人',
    width: 130,
    ellipsis: true,
    render: (_text: string) => {
      return _text || '--'
    },
  },
]

export const formData = (data: { payType: number }) => [
  {
    key: 1,
    field: 'TEXT',
    name: 'plate',
    label: '车牌号',
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'projectName',
    label: '项目名称',
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'parkName',
    label: '车场名称',
  },
  {
    key: 4,
    field: 'TEXT',
    name: 'operatorName',
    label: '操作人',
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'payTime',
    label: '缴费时间',
  },
  {
    key: 6,
    field: 'TEXT',
    name: 'tranId',
    label: '流水号',
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'tranAmount',
    label: '应收金额',
  },
  {
    key: 8,
    field: 'TEXT',
    name: 'deductedAmount',
    label: '优惠金额',
  },
  {
    key: 9,
    field: 'TEXT',
    name: 'cashAmount',
    label: '实收金额',
  },
  {
    key: 10,
    field: 'TEXT',
    name: 'payTypeName',
    label: '支付方式',
    props: {
      suffix: data.payType !== 4 && (
        <img
          src={payIcon[data.payType]}
          alt=""
          width={23}
          height={23}
          style={{ verticalAlign: 'top' }}
        />
      ),
    },
  },
]

export const detailMap = (data: any) => {
  return [
    {
      label: '项目名称',
      value: data?.projectName,
    },
    {
      label: '停车场名称',
      value: data?.parkName,
    },
    {
      label: '缴费时间',
      value: data.payTime,
    },
    {
      label: '流水号',
      value: data.tranId,
    },
    {
      label: '支付方式',
      value: data?.payTypeName,
      icon: payIcon[data.payType],
    },
    {
      label: '操作人',
      value: data?.operatorName,
    },
  ]
}
