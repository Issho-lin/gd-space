/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-11 11:32:01
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const adminColumns = [
  { key: 'enterpriseUserName', title: '姓名', ellipsis: true },
  { key: 'enterpriseName', title: '所属企业', ellipsis: true },
  { key: 'telephone', title: '手机号' },
]

export const staffColumns = [
  { key: 'enterpriseUserName', title: '企业员工姓名', ellipsis: true },
  { key: 'telephone', title: '手机号' },
  { key: 'enterpriseName', title: '所属企业', ellipsis: true },
]

export const detailFormData = [
  { label: '所属项目', key: 'projectName' },
  { label: '企业名称', key: 'enterpriseName' },
  { label: '联系人', key: 'managerName' },
  { label: '联系电话', key: 'telephone' },
  { label: '是否入驻', key: 'joined', render: (v: boolean) => (v ? '是' : '否') },
  { label: '企业类型', key: 'enterpriseTypeName' },
  { label: '所属区域', key: 'areaName' },
  { label: '所属楼栋', key: 'buildingName' },
  { label: '所属楼层', key: 'floorName' },
  { label: '详细地址', key: 'address' },
]
