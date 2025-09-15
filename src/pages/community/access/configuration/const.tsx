/*
 * @Author: liuyue
 * @Date: 2022-02-21 08:35:22
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 14:36:49
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

//列表
export const configurationColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 160,
  },
  {
    key: 'supplierName',
    title: '门禁厂商',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'productName',
    title: '产品名称',
    ellipsis: true,
    width: 140,
  },
  {
    key: 'projectCode',
    title: '关联项目ID',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'appKey',
    title: '应用key',
    ellipsis: true,
    width: 140,
    render: (_text: string) => {
      return _text || '--'
    },
  },
  {
    key: 'appSecret',
    title: '应用密钥',
    ellipsis: true,
    width: 210,
    render: (_text: string) => {
      return _text || '--'
    },
  },
  {
    key: 'appUrl',
    title: '请求URL',
    ellipsis: true,
    width: 210,
    render: (_text: string) => {
      return _text || '--'
    },
  },
]

//addForm配置
export const buildConfigFormData = (data: {
  projectOptions: any[]
  supplierOptions: any[]
  productOptions: any[]
}) => {
  const Fileds = [
    {
      key: '1',
      field: 'SELECT',
      name: 'projectId',
      label: '所属项目',
      options: data.projectOptions,
      rules: [{ required: true, message: '请选择所属项目' }],
    },
    {
      key: '2',
      field: 'SPAN',
      name: 'associatedYard',
      label: '关联门禁项目',
    },
    {
      key: '3',
      field: 'SELECT',
      name: 'supplierId',
      label: '门禁厂商',
      options: data.supplierOptions,
      rules: [{ required: true, message: '请选择门禁厂商' }],
    },
    {
      key: '4',
      field: 'SELECT',
      name: 'productId',
      label: '产品名称',
      options: data.productOptions,
      rules: [{ required: true, message: '请选择产品名称' }],
    },
    {
      key: '5',
      field: 'INPUT',
      name: 'projectCode',
      label: '关联项目ID',
      rules: [{ required: false }],
    },
    {
      key: '6',
      field: 'INPUT',
      name: 'appKey',
      label: '应用key',
      rules: [{ required: false }],
    },
    {
      key: '7',
      field: 'INPUT',
      name: 'appSecret',
      label: '应用密钥',
      rules: [{ required: false }],
    },
    {
      key: '8',
      field: 'INPUT',
      name: 'appUrl',
      label: '请求URL',
      rules: [{ required: false }],
    },
    {
      key: '9',
      field: 'INPUT',
      name: 'pictureUrl',
      label: '图片URL',
      rules: [{ required: false }],
    },
  ]
  return Fileds
}
