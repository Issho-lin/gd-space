/*
 * @Author: linqibin
 * @Date: 2021-11-30 18:06:25
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 10:13:40
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'roleCode',
    title: '编码',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'roleName',
    title: '角色名称',
    ellipsis: true,
    width: 90,
  },
  {
    key: 'remarks',
    title: '备注',
    ellipsis: true,
    width: 160,
  },
  {
    key: 'createTime',
    title: '创建时间',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'creatorName',
    title: '创建人',
    ellipsis: true,
    width: 70,
  },
]

export const _formData = () => [
  {
    key: '1',
    field: 'INPUT',
    name: 'roleName',
    label: '角色名称',
    rules: [{ required: true }],
  },
  // {
  //   key: '2',
  //   field: 'TREESELECT',
  //   name: 'organIds',
  //   label: '授权机构',
  //   rules: [{ required: true }],
  //   treeData: data.orgTree,
  //   props: {
  //     treeCheckable: true,
  //     maxTagCount: 5,
  //     treeCheckStrictly: true,
  //   },
  // },
  // {
  //   key: '3',
  //   field: 'TREESELECT',
  //   name: 'projectIds',
  //   label: '授权项目',
  //   treeData: data.projTree,
  //   props: {
  //     treeCheckable: true,
  //   },
  // },
  // {
  //   key: '4',
  //   field: 'TREESELECT',
  //   name: 'resIds',
  //   label: '授权菜单',
  //   treeData: data.resTree,
  //   props: {
  //     treeCheckable: true,
  //     maxTagCount: 5,
  //     showCheckedStrategy: 'TreeSelect.SHOW_ALL',
  //   },
  // },
  // {
  //   key: '5',
  //   field: 'TEXTAREA',
  //   name: 'remarks',
  //   label: '备注',
  //   props: {
  //     rows: 4,
  //   },
  // },
]
