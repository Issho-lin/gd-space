import { MeterReadingOverview } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useMeterOverviewApi() {
  const { run: getEnergyMeterNumber, data: meterNumberStatis } = useRequest(
    async (params: MeterReadingOverview.ReqEnergyMeterNumber) => {
      const res = await MeterReadingOverview.getEnergyMeterNumberApi(params)
      if (res.code === 200 && res.data) {
        return [
          { label: '表具总数', value: res.data.totalMeterNumber },
          { label: '电表数量', value: res.data.electricMeterNumber },
          { label: '水表数量', value: res.data.waterMeterNumber },
          { label: '告警数量', value: res.data.alarmMeterNumber },
        ]
      }
      return [
        { label: '表具总数', value: '--' },
        { label: '电表数量', value: '--' },
        { label: '水表数量', value: '--' },
        { label: '告警数量', value: '--' },
      ]
    },
    { manual: true },
  )

  const { run: getReadingPlan, data: readingPlan } = useRequest(
    async (params: MeterReadingOverview.ReqEnergyMeterNumber) => {
      const res = await MeterReadingOverview.getReadingPlanApi(params)
      if (res.code === 200 && res.data) {
        return {
          total: res.data.totalPlanNumber,
          records: [
            { value: res.data.waterPlanNumber, name: '水表', itemStyle: { color: '#f9906b' } },
            { value: res.data.gasPlanNumber, name: '气表', itemStyle: { color: '#bfe1ff' } },
            { value: res.data.electricPlanNumber, name: '电表', itemStyle: { color: '#6cd4e5' } },
          ],
        }
      }
      return {
        total: 0,
        records: [
          { value: 0, name: '水表', itemStyle: { color: '#f9906b' } },
          { value: 0, name: '气表', itemStyle: { color: '#bfe1ff' } },
          { value: 0, name: '电表', itemStyle: { color: '#6cd4e5' } },
        ],
      }
    },
    { manual: true },
  )

  const { run: getEnergyMeterTaskRate, data: meterTaskRateList } = useRequest(
    async (params: MeterReadingOverview.ReqEnergyMeterNumber) => {
      const res = await MeterReadingOverview.getEnergyMeterTaskRateApi(params)
      if (res.code === 200 && res.data) {
        return [
          { value: +res.data.waterMeterTaskRate.replace('%', ''), label: '水', color: '#EE683B' },
          {
            value: +res.data.electricMeterTaskRate.replace('%', ''),
            label: '电',
            color: '#71A8FD',
          },
          { value: +res.data.gasMeterTaskRate.replace('%', ''), label: '气', color: '#3CBFD5' },
        ]
      }
      return [
        { value: 0, label: '水', color: '#EE683B' },
        { value: 0, label: '电', color: '#71A8FD' },
        { value: 0, label: '气', color: '#3CBFD5' },
      ]
    },
    { manual: true },
  )

  const { run: getMeterReadingRecord, data: readingRecords } = useRequest(
    async (params: MeterReadingOverview.ReqEnergyMeterNumber & { type: string }) => {
      const res = await MeterReadingOverview.getMeterReadingRecordApi(params)
      if (res.code === 200 && res.data) {
        return {
          total: res.data.totalRecordNumber,
          records: [
            {
              value: res.data.waitAuditRecordNumber,
              name: '待审核',
              itemStyle: { color: '#71A8FD' },
            },
            { value: res.data.passRecordNumber, name: '已通过', itemStyle: { color: '#6CD4E5' } },
            { value: res.data.rejectRecordNumber, name: '已驳回', itemStyle: { color: '#FCDD8D' } },
            {
              value: res.data.waitSubmitRecordNumber,
              name: '待提交',
              itemStyle: { color: '#EE683B' },
            },
          ],
        }
      }
      return {
        total: 0,
        records: [
          { value: 0, name: '待审核', itemStyle: { color: '#71A8FD' } },
          { value: 0, name: '已通过', itemStyle: { color: '#6CD4E5' } },
          { value: 0, name: '已驳回', itemStyle: { color: '#FCDD8D' } },
          { value: 0, name: '待提交', itemStyle: { color: '#EE683B' } },
        ],
      }
    },
    { manual: true },
  )

  const { run: getEnergyMeterTaskOverdue, data: meterTaskOverdueData } = useRequest(
    async (params: MeterReadingOverview.ReqEnergyMeterNumber & { type: string }) => {
      const res = await MeterReadingOverview.getEnergyMeterTaskOverdueApi(params)
      if (res.code === 200 && res.data) {
        return {
          unFinished: {
            total: res.data.unfinishedTotal,
            records: [
              {
                name: '逾期未完成',
                value: res.data.overdueUnfinishedTotal,
                itemStyle: { color: '#EE683B', borderRadius: 10 },
              },
            ],
          },
          finished: {
            total: res.data.finishedTotal,
            records: [
              {
                name: '及时完成数',
                value: res.data.timelyFinishedTotal,
                itemStyle: { color: '#71A8FD', borderRadius: 10 },
              },
              {
                name: '逾期完成数',
                value: res.data.overdueFinishedTotal,
                itemStyle: { color: '#FCDD8D', borderRadius: 0 },
              },
            ],
          },
        }
      }
      return {
        unFinished: {
          total: 0,
          records: [
            {
              name: '逾期未完成',
              value: 0,
              itemStyle: { color: '#EE683B', borderRadius: 10 },
            },
          ],
        },
        finished: {
          total: 0,
          records: [
            {
              name: '及时完成数',
              value: 0,
              itemStyle: { color: '#71A8FD', borderRadius: 10 },
            },
            {
              name: '逾期完成数',
              value: 0,
              itemStyle: { color: '#FCDD8D', borderRadius: 0 },
            },
          ],
        },
      }
    },
    { manual: true },
  )

  return {
    getEnergyMeterNumber,
    meterNumberStatis,
    getReadingPlan,
    readingPlan,
    getEnergyMeterTaskRate,
    meterTaskRateList,
    getMeterReadingRecord,
    readingRecords,
    getEnergyMeterTaskOverdue,
    meterTaskOverdueData,
  }
}
