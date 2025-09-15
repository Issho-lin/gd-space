/*
 * @Author: liuyue
 * @Date: 2022-02-21 08:35:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-15 14:41:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
//进出场列表
import { TdWithCopy } from '@/components'

export const cardTypeOp: any = {
  1: '月卡车辆',
  2: '临停车辆',
}

export const parkRecordcolumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'plate',
    title: '车牌号',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'cardType',
    title: '车辆类型',
    width: 100,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { cardType } = record
      const cardTypeName = cardTypeOp[cardType] || '--'
      return cardTypeName
    },
  },
  {
    key: 'inTime',
    title: '进场时间',
    width: 150,
    ellipsis: true,
    // render: (text: string, record: any) => {
    //   const { inTime } = record
    //   //2022-02-17 19:21:54--->02/17 19:21:54
    //   const data = inTime
    //     ? inTime.split(' ')[0].split('-')[1] +
    //       '-' +
    //       inTime.split(' ')[0].split('-')[2] +
    //       ' ' +
    //       inTime.split(' ')[1]
    //     : '--'
    //   return data
    // },
  },
  {
    key: 'inLaneName',
    title: '进场通道',
    width: 110,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'outTime',
    title: '出场时间',
    width: 150,
    ellipsis: true,
    // render: (text: string, record: any) => {
    //   const { outTime } = record
    //   const data = outTime
    //     ? outTime.split(' ')[0].split('-')[1] +
    //       '-' +
    //       outTime.split(' ')[0].split('-')[2] +
    //       ' ' +
    //       outTime.split(' ')[1]
    //     : '--'
    //   return data
    // },
  },
  {
    key: 'outLaneName',
    title: '出场通道',
    width: 110,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    width: 90,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { cashAmount } = record
      return (
        <TdWithCopy padding={32}>
          <span style={{ color: '#F46143' }}>{cashAmount || 0}</span>
        </TdWithCopy>
      )
    },
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    width: 90,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    width: 90,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
]

export const errorTypeOp: any = {
  1: '出场无入场记录',
  2: '出入场时间一致',
  3: '异常缴费',
  4: '其他',
}

//异常进出记录
export const errorRecordcolumns = [
  {
    key: 'projectName',
    title: '项目名称',
    width: 125,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'plate',
    title: '车牌号',
    width: 125,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'errorType',
    title: '异常原因',
    width: 130,
    render: (text: string, record: any) => {
      const { errorType } = record
      const errorTypeName = errorTypeOp[errorType] || '--'
      return errorTypeName
    },
    ellipsis: true,
  },
  {
    key: 'inTime',
    title: '进场时间',
    width: 140,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { inTime } = record
      const data = inTime
        ? inTime.split(' ')[0].split('-')[1] +
          '-' +
          inTime.split(' ')[0].split('-')[2] +
          ' ' +
          inTime.split(' ')[1]
        : '--'
      return data
    },
  },
  {
    key: 'inLaneName',
    title: '进场通道',
    width: 110,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'outTime',
    title: '出场时间',
    width: 140,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { outTime } = record
      const data = outTime
        ? outTime.split(' ')[0].split('-')[1] +
          '-' +
          outTime.split(' ')[0].split('-')[2] +
          ' ' +
          outTime.split(' ')[1]
        : '--'
      return data
    },
  },
  {
    key: 'outLaneName',
    title: '出场通道',
    width: 110,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'cashAmount',
    title: '实收金额',
    width: 90,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { cashAmount } = record
      return (
        <TdWithCopy padding={32}>
          <span style={{ color: '#F46143' }}>{cashAmount || 0}</span>
        </TdWithCopy>
      )
    },
  },
  {
    key: 'tranAmount',
    title: '应收金额',
    width: 90,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
  {
    key: 'deductedAmount',
    title: '优惠金额',
    width: 90,
    ellipsis: true,
    render: (text: string) => {
      return text || '0'
    },
  },
]

export const inOrOutOp: any = {
  1: '入场',
  2: '出场',
}
export const errorTypeOenOp: any = {
  1: '人工放行',
  2: '其他',
}
export const statusOp: any = {
  0: '未审核',
  1: '已审核',
}
export const checkResultOp: any = {
  0: '确认无误',
  1: '确认有误',
}

export const filtersOptions = [
  {
    value: 1,
    label: '人工放行',
  },
  {
    value: 2,
    label: '其他',
  },
]

//异常开闸记录
export const errorOpenRecordcolumn1 = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'plate',
    title: '车牌号',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'inOrOut',
    title: '出入场',
    width: 85,
    render: (text: string, record: any) => {
      const { inOrOut } = record
      const inOrOutName = inOrOutOp[inOrOut] || '--'
      return inOrOutName
    },
    ellipsis: true,
  },
]
export const errorOpenRecordcolumn2 = [
  {
    key: 'openTime',
    title: '开闸时间',
    width: 135,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { openTime } = record
      const data = openTime
        ? openTime.split(' ')[0].split('-')[1] +
          '-' +
          openTime.split(' ')[0].split('-')[2] +
          ' ' +
          openTime.split(' ')[1]
        : '--'
      return data
    },
  },
  {
    key: 'laneName',
    title: '通道',
    width: 120,
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'status',
    title: '稽核状态',
    width: 100,
    render: (text: string, record: any) => {
      const { status } = record
      const statusName = statusOp[status] || '--'
      return statusName
    },
    ellipsis: true,
  },
  {
    key: 'checkResult',
    title: '稽核结果',
    width: 110,
    render: (text: string, record: any) => {
      const { checkResult } = record
      const checkResultName = checkResultOp[checkResult] || '--'
      return checkResultName
    },
    ellipsis: true,
  },
  {
    key: 'checkUserName',
    title: '稽核人',
    width: 100,
    ellipsis: true,
    render: (text: string, record: any) => {
      return record?.checkUserName || '--'
    },
  },
  {
    key: 'checkTime',
    title: '稽核时间',
    width: 135,
    ellipsis: true,
    render: (text: string, record: any) => {
      const { checkTime } = record
      const data = checkTime
        ? checkTime.split(' ')[0].split('-')[1] +
          '-' +
          checkTime.split(' ')[0].split('-')[2] +
          ' ' +
          checkTime.split(' ')[1]
        : '--'
      return data
    },
  },
]

export const detailMap = (data: any, title: string) => {
  let add = {}
  if (title === '进出场详情') {
    add = {
      label: '车辆类型',
      value: cardTypeOp[data?.cardType],
      isRed: true,
    }
  }

  if (title === '异常进出详情') {
    add = {
      label: '异常原因',
      value: errorTypeOp[data?.errorType],
      isRed: true,
    }
  }
  return [
    {
      label: '项目名称',
      value: data?.projectName,
    },
    {
      label: '车场名称',
      value: data?.parkName,
    },
    add,
  ]
}

export const openDetailMap = (data: any) => {
  return [
    {
      label: '项目名称',
      value: data?.projectName,
    },
    {
      label: '车场名称',
      value: data?.parkName,
    },
    {
      label: '异常开闸类型',
      value: errorTypeOenOp[data.errorType],
    },
    {
      label: '出入场',
      value: inOrOutOp[data.inOrOut],
    },
    {
      label: '通道',
      value: data?.laneName,
    },
    {
      label: '开闸时间',
      value: data?.openTime,
    },
  ]
}
