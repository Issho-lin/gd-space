/*
 * @Author: linqibin
 * @Date: 2024-03-11 17:54:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 09:29:12
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'productName',
    title: '所属产品',
    ellipsis: true,
  },
  {
    key: 'groupName',
    title: '一级分类名称',
    ellipsis: true,
  },
  {
    key: 'childName',
    title: '二级分类名称',
    ellipsis: true,
  },
  {
    key: 'monitorNames',
    title: '物模型名称',
    ellipsis: true,
  },
  {
    key: 'createUserName',
    title: '操作人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '添加时间',
    ellipsis: true,
  },
]

export const devColumns = [
  {
    key: 'dataItemName',
    title: '物模型名称',
    ellipsis: true,
  },
  {
    key: 'unit',
    title: '单位',
  },
]
