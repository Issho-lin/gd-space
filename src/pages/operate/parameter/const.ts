/*
 * @Author: liuyue
 * @Date: 2023-04-12 16:54:10
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-20 17:04:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const defaultColumns = [
  // {
  //   key: '1',
  //   title: '工单类型',
  //   ellipsis: true,
  //   editable: true,
  // },
  {
    key: 'paramName',
    title: '*参数名称',
    ellipsis: true,
    editable: true,
  },
  {
    key: 'paramType',
    title: '*参数类型',
    ellipsis: true,
    editable: true,
  },
  {
    key: 'paramCode',
    title: '*参数',
    ellipsis: true,
    editable: true,
  },
  // {
  //   key: '5',
  //   title: '系统标识',
  //   ellipsis: true,
  //   editable: true,
  // },
  {
    key: 'paramDesc',
    title: '描述',
    ellipsis: true,
    editable: true,
  },
]

export const typeOp = [
  {
    label: 'String',
    value: 'String',
  },
  {
    label: 'Int',
    value: 'Int',
  },
  {
    label: 'Float',
    value: 'Float',
  },
  {
    label: 'Boolean',
    value: 'Boolean',
  },
  {
    label: 'Enum',
    value: 'Enum',
  },
  {
    label: 'Timestamp',
    value: 'Timestamp',
  },
]
