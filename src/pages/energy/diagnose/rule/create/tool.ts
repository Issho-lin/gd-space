import dayjs from 'dayjs'
import {
  DATE_CYCLE,
  EXCUTE_DEVICE_TRIGGER_TYPE,
  EXCUTE_TYPE,
  LIMIT_DEVICE_TRIGGER_TYPE,
  LIMIT_TYPE,
  TRIGGER_MODE,
  TRIGGER_TYPE,
} from './fields/const'

export const triggerDataModel = (data: any) => {
  return data?.map((item) => {
    let res: any = {
      triggerType: item.triggerType,
      triggerMode: item.triggerMode,
    }
    // 模型
    if (item.triggerType === TRIGGER_TYPE.ENERGY_MODEL) {
      res = {
        ...res,
        modelId: item.modelId,
        subItemId: item.subItemId,
      }
    } else if (item.triggerType === TRIGGER_TYPE.ENERGY_TYPE) {
      res = {
        ...res,
        energyTypeId: item.energyTypeId,
      }
    }
    // 数据对比
    if (item.triggerMode === TRIGGER_MODE.DATA) {
      res = {
        ...res,
        dataType: item.dataType,
        operator: item.operator,
        operatorValue: item.operatorValue,
        statCycle: item.statCycle,
        statCycleType: item.statCycleType,
      }
    } else if (item.triggerMode === TRIGGER_MODE.LOSS) {
      res = {
        ...res,
        lossType: item.lossType,
        operator: item.operator,
        operatorValue: item.operatorValue,
        lossOperator: item.lossOperator,
        lossOperatorValue: item.lossOperatorValue,
        lossStatCycle: item.lossStatCycle,
        lossStatTime: item.lossStatTime,
        lossStatTimeType: item.lossStatTimeType,
      }
    } else if (item.triggerMode === TRIGGER_MODE.QUOTA) {
      res = {
        ...res,
        quotaPlanId: item.quotaPlanId,
        quotaWarnType: item.quotaWarnType,
        operator: item.operator,
        operatorValue: item.operatorValue,
        quotaStatCycle: item.quotaStatCycle,
      }
    }
    return res
  })
}

export const limitDataModel = (data: any) => {
  return data?.map((item) => {
    let res: any = { conditionType: item.conditionType }
    if (item.conditionType === LIMIT_TYPE.DEVICE) {
      const [categoryId, subCategoryId, productId] = item.productLevel
      res = {
        ...res,
        categoryId,
        subCategoryId,
        productId,
        productCode: item.productCode,
        deviceId: item.deviceId,
        deviceName: item.deviceName,
        deviceTriggerType: item.deviceTriggerType,
      }
      if (item.deviceTriggerType === LIMIT_DEVICE_TRIGGER_TYPE.PROPERTY) {
        res = {
          ...res,
          attrCode: item.attrCode,
          attrName: item.attrName,
          attrCondition: item.attrCondition,
          attrConditionValue: item.attrValue,
          attrValueName: item.attrValueName,
        }
      } else if (item.deviceTriggerType === LIMIT_DEVICE_TRIGGER_TYPE.STATUS) {
        res = { ...res, statusTrigger: item.statusTrigger }
      }
    } else if (item.conditionType === LIMIT_TYPE.TIME_RANGE) {
      const [limitStartTime, limitEndTime] = item.limitTime.map((time) =>
        dayjs(time).format('HH:mm'),
      )
      res = { ...res, limitStartTime, limitEndTime, timeType: item.timeType }
      if (item.timeType === DATE_CYCLE.EVERY_WEEK) {
        res = { ...res, timeWeek: item.timeWeek.sort((a, b) => a - b).join(',') }
      } else if (item.timeType === DATE_CYCLE.ASSIGN_DATE) {
        const [startDayTime, endDayTime] = item.dayTime.map((time) =>
          dayjs(time).format('YYYY-MM-DD'),
        )
        res = { ...res, startDayTime, endDayTime }
      }
    }
    return res
  })
}

export const excuteDataModel = (data: any) => {
  const activeDeviceList: any[] = [],
    activeNoticeList: any[] = []
  data.forEach((item) => {
    if (item.excuteType === EXCUTE_TYPE.DEVICE) {
      const [categoryId, subCategoryId, productId] = item.productLevel
      let res: any = {
        categoryId,
        subCategoryId,
        productId,
        productCode: item.productCode,
        deviceId: item.deviceId,
        deviceName: item.deviceName,
        deviceTriggerType: item.deviceTriggerType,
      }
      if (item.deviceTriggerType === EXCUTE_DEVICE_TRIGGER_TYPE.PROPERTY) {
        res = {
          ...res,
          attrCode: item.attrCode,
          attrName: item.attrName,
          attrValue: item.attrValue,
          attrValueName: item.attrValueName,
        }
      } else if (item.deviceTriggerType === EXCUTE_DEVICE_TRIGGER_TYPE.SERVICE) {
        // res = { ...res, statusTrigger: item.statusTrigger }
        const serviceInputParam = {}
        item.serviceInputKeys
          ?.split(',')
          ?.forEach((key) => (serviceInputParam[key] = item[key] ?? ''))
        res = {
          ...res,
          serviceCode: item.serviceCode,
          serviceName: item.serviceName,
          serviceInputParam: JSON.stringify(serviceInputParam),
        }
      }
      activeDeviceList.push(res)
    } else if (item.excuteType === EXCUTE_TYPE.ALARM_NOTICE) {
      let res: any = {
        displayMethod: item.displayMethod.join(','),
        grade: item.grade,
        pushLevel: item.pushLevel.map((p) => p.value).join(','),
        pushLevelName: item.pushLevel.map((p) => p.label).join(','),
        notifyUserList: JSON.parse(item.notifyUserList),
        generateWorkOrder: item.generateWorkOrder,
      }
      if (item.generateWorkOrder === 'YES') {
        res = { ...res, typeCode: item.typeCode, autoClearingAlarms: item.autoClearingAlarms }
      }
      activeNoticeList.push(res)
    }
  })
  return { activeDeviceList, activeNoticeList }
}

export const isValidBetween = (s: string) => {
  const pattern = /^(\d+),(\d+)$/
  const match = s.match(pattern)
  if (match) {
    const num1 = parseInt(match[1], 10)
    const num2 = parseInt(match[2], 10)
    return num2 > num1
  }
  return false
}
