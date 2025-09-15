/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-22 14:15:31
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import type { ResStadiumPages } from '@/api/zone/stadium'
import { PreviewImg } from '@components'
import dayjs from 'dayjs'

export const _columns = [
  { key: 'projectName', title: '所属项目', ellipsis: true },
  { key: 'venueName', title: '场馆名称', ellipsis: true },
  { key: 'enterpriseName', title: '企业主体', ellipsis: true },
  { key: 'creatorName', title: '创建人' },
  {
    key: 'createTime',
    title: '创建时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'updateTime',
    title: '最后更新时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]

export const adminColumns = [
  { key: 'enterpriseUserName', title: '姓名', ellipsis: true },
  { key: 'enterpriseName', title: '所属企业', ellipsis: true },
  { key: 'telephone', title: '手机号' },
]

export const infoColumns = [
  { key: 'venueName', title: '场馆名称' },
  { key: 'venueAddress', title: '场馆地址' },
  { key: 'venuePhone', title: '场馆电话' },
  { key: 'venueLink', title: '联系人' },
  { key: 'linkPhone', title: '联系电话' },
  { key: 'venueNotice', title: '订场须知' },
  {
    key: 'enterpriseName',
    title: '企业经营主体',
    render: (v: string, record: ResStadiumPages) => `${record.projectName}/${v}`,
  },
  { key: 'categoryName', title: '场馆项目' },
  {
    key: 'venuePic',
    title: '场馆图片',
    span: 24,
    render: (v: string, _record: any, imagePath: string) => <PreviewImg src={imagePath + v} />,
  },
  {
    key: 'venueDesc',
    title: '场馆信息',
    span: 24,
    render: (v: string) => <div dangerouslySetInnerHTML={{ __html: v }} />,
  },
]
