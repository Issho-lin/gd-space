import { POST } from '@/utils/request'

export type ReqExportAccessAlarm = {
  projectIds?: number[]
  status?: number
  searchKey?: string
  categoryId: string
  subCategoryId: string
  alarmLevel?: string
}

export const exportAccessAlarmApi = (params: ReqExportAccessAlarm) => {
  return POST('/platform/ibms/warninginfo/export', params, 'blob')
}
