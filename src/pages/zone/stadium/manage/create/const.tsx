/*
 * @Author: linqibin
 * @Date: 2024-10-31 16:47:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-17 11:08:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ColorBlock } from '@/components/colorpicker'
import { Typography } from 'antd'

export const steps = [
  { key: 1, title: '基本信息' },
  { key: 2, title: '场馆项目设置' },
  { key: 3, title: '场地设置' },
  { key: 4, title: '时段设置' },
  { key: 5, title: '价格方案配置' },
]

export const data = [
  {
    title: '球类项目',
    key: 1,
    children: [
      { title: '篮球', key: 11 },
      { title: '羽毛球', key: 12 },
      { title: '乒乓球', key: 13 },
      { title: '网球', key: 14 },
    ],
  },
  {
    title: '健身运动',
    key: 2,
    children: [
      { title: '太极拳', key: 21 },
      { title: '跆拳道', key: 22 },
    ],
  },
  {
    title: '水上运动',
    key: 3,
    children: [
      { title: '跳水', key: 31 },
      { title: '赛艇', key: 32 },
      { title: '划船', key: 33 },
    ],
  },
]

export const itemList = [
  { title: '篮球', key: 11, pid: 1, pName: '球类项目' },
  { title: '羽毛球', key: 12, pid: 1, pName: '球类项目' },
  { title: '乒乓球', key: 13, pid: 1, pName: '球类项目' },
  { title: '网球', key: 14, pid: 1, pName: '球类项目' },
  { title: '太极拳', key: 21, pid: 2, pName: '健身运动' },
  { title: '跆拳道', key: 22, pid: 2, pName: '健身运动' },
  { title: '跳水', key: 31, pid: 3, pName: '水上运动' },
  { title: '赛艇', key: 32, pid: 3, pName: '水上运动' },
  { title: '划船', key: 33, pid: 3, pName: '水上运动' },
]

export const thirdColumns = [
  { key: 'areaName', title: '场地名称' },
  { key: 'bookingLimit', title: '预定上限数量' },
  { key: 'displayOrder', title: '显示顺序号' },
  {
    key: 'areaStatus',
    title: '状态',
    render: (v: number) => (
      <Typography.Text type={v === 1 ? 'success' : 'danger'}>
        {v === 1 ? '启用' : '禁用'}
      </Typography.Text>
    ),
  },
]

export const fourthColumns = [
  { key: 'timeStart', title: '开始时间' },
  { key: 'timeEnd', title: '结束时间' },
  {
    key: 'timeStatus',
    title: '状态',
    render: (v: number) => (
      <Typography.Text type={v === 1 ? 'success' : 'danger'}>
        {v === 1 ? '启用' : '禁用'}
      </Typography.Text>
    ),
  },
]

export const fifthColumns = [
  { key: 'planName', title: '价格方案名称', ellipsis: true },
  { key: 'planDesc', title: '备注', ellipsis: true },
  { key: 'planLevel', title: '优先级' },
  { key: 'planColor', title: '方案颜色', render: (v: string) => <ColorBlock color={v} /> },
]

export const timeRange = (start: number, end: number) => {
  const result: number[] = []
  for (let i = start; i < end; i++) {
    result.push(i)
  }
  return result
}
