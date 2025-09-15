/*
 * @Author: linqibin
 * @Date: 2023-08-01 15:29:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-10 09:51:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'employeeCode',
    title: '工号',
  },
  {
    key: 'employeeName',
    title: '姓名',
  },
  {
    key: 'shouldDutyNum',
    title: '应打卡班次',
  },
  {
    key: 'waitDutyNum',
    title: '待打卡班次',
  },
  {
    key: 'actualDutyNum',
    title: '实际打卡班次',
  },
  {
    key: 'attendanceRate',
    title: '出勤率',
  },
]

export const _columns2 = [
  {
    key: 'classesName',
    title: '应打卡班次',
    render: (_v: any, record: any) => {
      return `${record.schedulingTime} ${record.week} ${record.classesName}：${record.classesTimeSlot}`
    },
  },
  {
    key: 'clockInStatus',
    title: '打卡情况',
    render: (v: number) => {
      return v === 0 ? '未打卡' : '已打卡'
    },
  },
]

export const _columns3 = [
  {
    key: 'classesName',
    title: '待打卡班次',
    render: (_v: any, record: any) => {
      return `${record.schedulingTime} ${record.week} ${record.classesName}：${record.classesTimeSlot}`
    },
  },
]
