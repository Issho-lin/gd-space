/*
 * @Author: linqibin
 * @Date: 2023-08-03 15:36:16
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-10 16:00:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'
import dayjs from 'dayjs'

export const FILE_TYPE_MAP = new Map([
  ['DOC', 'doc'],
  ['DOCX', 'docx'],
  ['XLS', 'xls'],
  ['XLSX', 'xlsx'],
  ['PPT', 'ppt'],
  ['PPTX', 'pptx'],
  ['PDF', 'pdf'],
  ['JPG', 'jpg'],
  ['PNG', 'png'],
  ['MP4', 'mp4'],
  ['AVI', 'avi'],
  ['MOV', 'mov'],
])

export const FILE_TYPE_OPTIONS = generateMapToOptions(FILE_TYPE_MAP)

// interface ColumnsProps {
//   onActions: (type: string, record: any) => void
//   // onFilter: (value: string) => void
// }

// export function useColumns({ onActions }: ColumnsProps) {
//   const [_columns] = useFilters({
//     _columns: ,
//   })

//   const [columns] = useColumn({
//     _columns,
//     actions: ['edit', 'delete'],
//     fixed: 'right',
//     width: 140,
//     onClick: onActions,
//   })

//   return [columns]
// }

export const _columns = [
  {
    key: 'code',
    title: '文档编号',
  },
  {
    key: 'title',
    title: '文档名称',
    ellipsis: true,
  },
  {
    key: 'ext',
    title: '文档格式',
    // filters: FILE_TYPE_OPTIONS,
    // onFilter,
  },
  {
    key: 'catagoryName',
    title: '所属分类',
    ellipsis: true,
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
  {
    key: 'updateName',
    title: '更新人',
  },
  {
    key: 'updateTime',
    title: '最近更新时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
