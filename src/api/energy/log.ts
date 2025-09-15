import { POST } from '@/utils/request'

export enum BusinessModule {
  quotaPlan = 'quota_plan',
  consumptionModel = 'consumption_model',
  consumptionTemplate = 'consumption_template',
}

export type ReqOperationLog = {
  businessId: number
  businessModule: `${BusinessModule}`
  startDate?: string
  endDate?: string
}
export type ResOperationLog = {
  creatorName: string
  createTime: number
  operationType: string
}

export const getOperationLogApi = (params: ReqOperationLog) => {
  return POST<ResOperationLog[]>('/platform/energy/operationLog/queryList', params, 'json', {
    __NO_SURVEY__: true,
  })
}
