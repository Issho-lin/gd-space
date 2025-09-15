/*
 * @Author: linqibin
 * @Date: 2021-11-30 10:50:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-03 17:13:49
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { PreviewImg } from '@/components'
import { Regs } from '@/utils/check'

export const _formData = [
  {
    key: '1',
    field: 'INPUT',
    name: 'loginName',
    label: '用户账号',
    rules: [{ required: true }],
  },
  {
    key: '2',
    field: 'INPUT',
    name: 'realName',
    label: '姓名',
    rules: [{ required: true }],
  },
  {
    key: '3',
    field: 'INPUT',
    name: 'mobile',
    label: '手机号',
    rules: [{ required: true }, { pattern: Regs.mobile, message: '手机号码格式错误' }],
  },
]

export const _columns = [
  {
    key: 'headPhoto',
    title: '头像',
    width: 80,
    ellipsis: true,
    render: (url: string, record: any) => {
      // console.log(record.color)
      return url ? (
        <PreviewImg src={url} objectFit="cover" width={48} height={48} borderRadius="50%" />
      ) : (
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            lineHeight: '48px',
            textAlign: 'center',
            backgroundColor: record.color,
            color: '#fff',
            fontSize: 18,
          }}
        >
          {record.realName.slice(0, 1)}
        </div>
      )
    },
  },
  {
    key: 'realName',
    title: '姓名',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'loginName',
    title: '用户账号',
    ellipsis: true,
    width: 130,
  },
  {
    key: 'roleNames',
    title: '角色名称',
    ellipsis: true,
    width: 150,
  },
  {
    key: 'mobile',
    title: '手机号',
    width: 130,
    ellipsis: true,
  },
  // {
  //   key: 'lastLoginTime',
  //   title: '最后登录时间',
  // },
  {
    key: 'creatorName',
    title: '创建人名称',
    ellipsis: true,
    width: 110,
  },
  // {
  //   key: 'status',
  //   title: '状态',
  //   width: 90,
  //   render: (status: number) => {
  //     return <TdStatusSpan status={status} />
  //   },
  // },
  {
    key: 'createTime',
    title: '创建时间',
    ellipsis: true,
    width: 170,
  },
]

export const ValidateOpt = [
  {
    value: 1,
    label: '1天',
  },
  {
    value: 3,
    label: '3天',
  },
  {
    value: 7,
    label: '7天',
  },
  {
    value: 30,
    label: '30天',
  },
  {
    value: 99,
    label: '永久',
  },
  {
    value: 100,
    label: '自定义日期',
  },
]
