/*
 * @Author: linqibin
 * @Date: 2024-08-26 09:22:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-03 14:37:04
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { MeterReadingRecord } from '@/api/energy'
import { APPROVE_RST } from '@/pages/energy/meterReading/record/const'
import { useRequest } from 'ahooks'

export function useMeterRecordApi() {
  const {
    run: getMeterReadingRecord,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: MeterReadingRecord.ReqMeterReadingRecord) => {
      const res = await MeterReadingRecord.getMeterReadingRecordApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: getMeterRecordDetail, data: detailData } = useRequest(
    async (params: { id: number }) => {
      const res = await MeterReadingRecord.getMeterRecordDetailApi(params)
      if (res.code === 200 && res.data) {
        return {
          ...res.data,
          subTaskList:
            res.data.subTaskList?.map((item) => ({
              ...item,
              taskHandler: res.data.taskHandler,
            })) ?? [],
        }
      }
    },
    { manual: true },
  )

  const { runAsync: approvedMeterRecord, loading: confirmLoading } = useRequest(
    async (params: MeterReadingRecord.ReqApproved[], approveResult: string) => {
      let res: any = null
      if (approveResult === APPROVE_RST.RESOLVE) {
        res = await MeterReadingRecord.approvedMeterRecordApi(params)
      } else if (approveResult === APPROVE_RST.REJECT) {
        res = await MeterReadingRecord.rejectMeterRecordApi(params)
      }
      if (res.code === 200) {
        return Promise.resolve('success')
      }
      return Promise.reject(new Error('fail'))
    },
    { manual: true },
  )

  return {
    getMeterReadingRecord,
    total,
    records,
    loading,
    getMeterRecordDetail,
    detailData,
    approvedMeterRecord,
    confirmLoading,
  }
}
