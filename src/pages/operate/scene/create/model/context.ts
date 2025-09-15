import type { Dispatch, SetStateAction } from 'react'
import { createContext } from 'react'

export type ConditionTag = {
  id: number | string
  content: string
  type: 'attributeList' | 'eventsList' | 'serviceList'
}

export type CommonProduct = {
  id?: number
  subCategoryId?: string
  subCategoryName?: string
  productCode: string
  productName: string
  productId: number
  devId?: number
  deviceId?: string
  deviceCode?: string
  deviceName?: string
  conditionTags?: ConditionTag[]
}

type TriggerProduct = CommonProduct & {
  eventsList: {
    eventCode: string
    eventName: string
    eventType: string
    eventTypeName: string
    eventCondition: string
    eventConditionValue: string
    eventValueName: string
  }[]
  attributeList: {
    attrCode: string
    attrName: string
    attrCondition: string
    attrConditionValue: string
    attrValueName: string
  }[]
}

type TriggerTime = {
  timeType: number
  triggerTime: string
  timeWeek?: string
  startTime?: string
  endTime?: string
}
export interface ITCTX {
  triggerProductList: TriggerProduct[]
  triggerTimeList: TriggerTime[]
  setTriggerProductList?: Dispatch<SetStateAction<TriggerProduct[]>>
  setTriggerTimeList?: Dispatch<SetStateAction<TriggerTime[]>>
}

export const TriggerCtx = createContext<ITCTX>({
  triggerProductList: [],
  triggerTimeList: [],
})

type LimitProduct = CommonProduct & {
  eventsList: {
    eventCode: string
    eventName: string
    eventType: number
    eventTypeName: string
    eventCondition: string
    eventConditionValue: string
    eventValueName: string
  }[]
  attributeList: {
    attrCode: string
    attrName: string
    attrCondition: string
    attrConditionValue: string
    attrValueName: string
  }[]
}

type LimitTime = {
  timeType: number
  timeWeek?: string
  limitStartTime?: string
  limitEndTime?: string
  startTime?: string
  endTime?: string
}

export interface ILCTX {
  limitProductList: LimitProduct[]
  limitTimeList: LimitTime[]
  setLimitProductList?: Dispatch<SetStateAction<LimitProduct[]>>
  setLimitTimeList?: Dispatch<SetStateAction<LimitTime[]>>
}

export const LimitCtx = createContext<ILCTX>({
  limitProductList: [],
  limitTimeList: [],
})

type ActiveProduct = CommonProduct & {
  attributeList: {
    attrCode: string
    attrName: string
    attrValue: string
    attrValueName: string
  }[]
  serviceList: {
    serviceCode: string
    serviceName: string
    serviceInputParam: string
    // serviceOutputParam: string
  }[]
}

type Message = {
  schemeName: string
  ruleName: string
  notifyContent: string
  notifyDescription: string
  notifyMethod: number
  displayMethod: number
  ruleTimeMin: number
  ruleTimeHour: number
  notifyTerminal: string
  pushLevel: string
  pushLevelName: string
  notifyApp: string
  messageUserList?: {
    userId: number
    userName: string
  }[]
}

type WorkOrder = {
  workOrderTempId: number
  workOrderContent: string
  workOrderPic: string
  ruleTimeMin: number
  ruleTimeHour: number
}

type ReservePlan = {
  libId: number
  libName: string
  reserveId: number
  reserveName: string
}
export interface IECTX {
  activeProductList: ActiveProduct[]
  messageList: Message[]
  workOrderList: WorkOrder[]
  reservePlanList: ReservePlan[]
  setActiveProductList?: Dispatch<SetStateAction<ActiveProduct[]>>
  setMessageList?: Dispatch<SetStateAction<Message[]>>
  setWorkOrderList?: Dispatch<SetStateAction<WorkOrder[]>>
  setReservePlanList?: Dispatch<SetStateAction<ReservePlan[]>>
}

export const ExecuteCtx = createContext<IECTX>({
  activeProductList: [],
  messageList: [],
  workOrderList: [],
  reservePlanList: [],
})
