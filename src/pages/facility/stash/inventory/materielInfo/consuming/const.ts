/*
 * @Author: linqibin
 * @Date: 2023-07-28 11:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-14 11:15:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'employeeName',
    title: '姓名',
  },
  {
    key: 'employeeDepartment',
    title: '所属部门',
  },
  {
    key: 'employeePhone',
    title: '联系方式',
  },
  {
    key: 'requisitionType',
    title: '领用类型',
  },
  {
    key: 'lastTime',
    title: '最新领用时间',
  },
]

export const borrowColumns = [
  {
    key: 'index',
    title: '序号',
  },
  {
    key: 'materialCode',
    title: '物料编码',
  },
  {
    key: 'materialClassificationName',
    title: '物料分类',
  },
  {
    key: 'materialName',
    title: '物料名称',
  },
  // {
  //   key: '4',
  //   title: '固定资产编码',
  // },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'applyQty',
    title: '借用数量',
  },
  {
    key: 'applyTime',
    title: '借用时间',
  },
  {
    key: 'expectedReturnDate',
    title: '预计归还时间',
  },
]

export const receiveColumns = [
  {
    key: 'index',
    title: '序号',
  },
  {
    key: 'materialCode',
    title: '物料编码',
  },
  {
    key: 'materialClassificationName',
    title: '物料分类',
  },
  {
    key: 'materialName',
    title: '物料名称',
  },
  // {
  //   key: '4',
  //   title: '固定资产编码',
  // },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'brand',
    title: '品牌',
  },
  {
    key: 'applyNum',
    title: '领用数量',
  },
  {
    key: 'submissionTime',
    title: '最新领用时间',
  },
]
