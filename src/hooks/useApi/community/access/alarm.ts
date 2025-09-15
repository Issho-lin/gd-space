/*
 * @Author: linqibin
 * @Date: 2024-01-18 16:19:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 14:33:18
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { AccessAlarm } from '@/api/community'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useAccessAlarmApi() {
  const { runAsync: exportAccessAlarm, loading } = useRequest(async (params: AccessAlarm.ReqExportAccessAlarm) => {
    try {
      const res = await (<any>AccessAlarm.exportAccessAlarmApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    exportAccessAlarm,
    loading
  }
}
