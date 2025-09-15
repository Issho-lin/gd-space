/*
 * @Author: linqibin
 * @Date: 2023-05-26 09:16:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-02 17:38:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
/*
 * @Author: linqibin
 * @Date: 2023-05-26 09:16:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-26 16:08:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Scheduling } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useSchedulingApi() {
  const [schedulingPages, setSchedulingPages] = useState<Scheduling.ResScheduling[]>([])
  /** 查询排班-分页 */
  const { run: fetchSchedulingPages, loading } = useRequest(async (params: Scheduling.ReqSchedulingPage) => {
    try {
      const res = await Scheduling.fetchSchedulingPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setSchedulingPages(
          (data ?? []).map((item, index) => ({
            ...item,
            order: index + 1,
          })),
        )
      }
    } catch (error) {}
  }, { manual: true })
  /** 新增人员 */
  const addSchedulingPerson = useRequest(
    async (params: Scheduling.ReqAddSchedulingPerson[], onSuccess?: VoidFunction) => {
      try {
        const res = await Scheduling.addSchedulingPersonApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑-设置班次 */
  const editScheduling = useRequest(
    async (params: Scheduling.ReqEditScheduling, onSuccess?: VoidFunction) => {
      try {
        const res = await Scheduling.editSchedulingApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 导出排班 */
  const exportScheduling = useRequest(async (params: Scheduling.ReqExportScheduling) => {
    try {
      const res = await (<any>Scheduling.exportSchedulingApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  /** 下载排班模板 */
  const downloadSchedulingTemplate = useCallback(
    async (params: { projectId: number; type: 'month' | 'week' }) => {
      try {
        let res: any
        if (params.type === 'month') {
          res = await (<any>(
            Scheduling.downloadSchedulingTemplateByMonthApi({ projectId: params.projectId })
          ))
        } else {
          res = await (<any>(
            Scheduling.downloadSchedulingTemplateByWeekApi({ projectId: params.projectId })
          ))
        }
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    schedulingPages,
    loading,
    fetchSchedulingPages,
    addSchedulingPerson,
    editScheduling,
    exportScheduling,
    downloadSchedulingTemplate,
  }
}

export function useOnDutyRecordApi() {
  const [dutyRecords, setDutyRecords] = useState<Scheduling.ResDutyRecord[]>([])
  const { run: getDutyRecords, loading } = useRequest(async (params: Scheduling.ReqDutyRecord) => {
    try {
      const res = await Scheduling.getDutyRecordsApi(params)
      const { code, data } = res
      if (code === 200) {
        setDutyRecords(
          (data ?? []).map((item, index) => ({
            ...item,
            order: index + 1,
          })),
        )
      }
    } catch (error) {}
  }, { manual: true })
  // 导出
  const exportDutyRecord = useRequest(async (params: Scheduling.ReqDutyRecord) => {
    try {
      const res = await (<any>Scheduling.exportDutyRecordApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })
  return {
    dutyRecords,
    loading,
    getDutyRecords,
    exportDutyRecord,
  }
}
