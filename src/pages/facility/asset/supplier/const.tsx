/*
 * @Author: linqibin
 * @Date: 2023-08-01 17:08:12
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-07 08:42:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'typeName',
    title: '供应商类型',
  },
  {
    key: 'supplierName',
    title: '供应商名称',
    ellipsis: true,
  },
  {
    key: 'supplierShortName',
    title: '供应商简称',
    ellipsis: true,
  },
  {
    key: 'contactsName',
    title: '主要联系人',
    ellipsis: true,
  },
  {
    key: 'contactsMobile',
    title: '联系方式',
    ellipsis: true,
  },
  {
    key: 'contractNumber',
    title: '合同编号',
    ellipsis: true,
  },
]

export const contactssColumns = [
  {
    key: 'contactsName',
    title: '联系人姓名',
  },
  {
    key: 'contactsMobile',
    title: '手机号',
  },
  {
    key: 'contactsPosition',
    title: '职位',
  },
]

export const contractsColumns = [
  {
    key: 'contractNumber',
    title: '合同编号',
  },
  {
    key: 'contractStartDate',
    title: '合同开始时间',
  },
  {
    key: 'contractEndDate',
    title: '合同结束时间',
  },
  {
    key: 'filePath',
    title: '合同附件',
    render: (v: string, record: any) => {
      if (!v) {
        return '未上传附件'
      }
      return (
        <a href={record.imagePath + v} target="_blank" download={record.fileName} rel="noreferrer">
          {record.fileName ?? v}
        </a>
      )
    },
  },
]
