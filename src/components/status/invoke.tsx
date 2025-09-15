/*
 * @Author: linqibin
 * @Date: 2023-05-08 17:19:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-08 17:20:01
 * @Description: 表格单元格-启用/禁用
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { InvokeStatusMap } from '@/constans/status'

const InvokeStatusTd: React.FC<{
  status: number
}> = ({ status }) => {
  return (
    <span style={{ color: status === 1 ? '#3B3939' : '#FA1313' }}>
      {InvokeStatusMap.get(status)}
    </span>
  )
}
export default InvokeStatusTd
