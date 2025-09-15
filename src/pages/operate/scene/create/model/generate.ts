/*
 * @Author: linqibin
 * @Date: 2023-04-23 16:53:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-15 16:16:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { arrUnique } from '@/utils/array'
import { ConditionMap, DEVICE_STATUS_MAP } from './const'
import type { CommonProduct, ConditionTag, IECTX, ILCTX, ITCTX } from './context'

// type SubCategoryType = {
//   subCategoryId: string
//   subCategoryName: string
// }

type ProductType = {
  productId: number
  productCode: string
  productName: string
}

export const generateProductTree = (list: CommonProduct[]) => {
  //   const subCategoryList = arrUnique(
  //     list.map((item) => ({
  //       subCategoryId: item.subCategoryId,
  //       subCategoryName: item.subCategoryName,
  //     })),
  //     'subCategoryId',
  //   ) as SubCategoryType[]

  //   return subCategoryList.map((item) => ({
  //     ...item,
  //     key: item.subCategoryId,
  //     title: item.subCategoryName,
  //     children: arrUnique(
  //       list
  //         .filter((o) => o.subCategoryId === item.subCategoryId)
  //         .map((o) => ({
  //           ...o,
  //           key: o.productId,
  //           title: o.productName,
  //         })),
  //       'productId',
  //     ) as typeof list,
  //   }))
  return [
    {
      key: 'all',
      title: '全部',
      children: arrUnique(
        list.map((item) => ({
          ...item,
          key: item.productId,
          title: item.productName,
        })),
      ),
    },
  ]
}

export const generateDeviceTree = (list: CommonProduct[]) => {
  const productList = arrUnique(
    list.map((item) => ({
      productCode: item.productCode,
      productName: item.productName,
      productId: item.productId,
    })),
    'productId',
  ) as ProductType[]

  return productList.map((item) => {
    return {
      ...item,
      key: item.productCode,
      title: item.productName,
      children: arrUnique(
        list
          .filter((o) => o.productId === item.productId)
          .map((o) => ({
            ...o,
            key: o.devId,
            title: o.deviceName,
          }))
          .filter((o) => o.devId !== undefined),
        'devId',
      ) as typeof list,
    }
  })
}

export const generateConditionTags = (name: string, value: any, uuid: number | string) => {
  console.log(name, value)
  const list: ConditionTag[] = []
  if (name === 'attributeList') {
    list.push({
      id: uuid,
      type: name,
      content: value.attrName + (ConditionMap[value.attrCondition] ?? '') + value.attrValueName,
    })
  } else if (name === 'eventsList') {
    list.push({
      id: uuid,
      type: name,
      content: value.eventName + (ConditionMap[value.eventCondition] ?? '') + value.eventValueName,
    })
  } else if (name === 'serviceList') {
    list.push({
      id: uuid,
      type: name,
      content: value.serviceName + value.serviceInputParam,
    })
  } else if (name === 'statusTrigger') {
    list.push({
      id: uuid,
      type: name as any,
      content: `设备${DEVICE_STATUS_MAP.get(value.statusTrigger)}`,
    })
  }
  return list
}

type CreateProduct = {
  triggerProductList: ITCTX['triggerProductList']
  limitProductList: ILCTX['limitProductList']
  activeProductList: IECTX['activeProductList']
}

export const generateCreateParams = (
  { triggerProductList, limitProductList, activeProductList }: CreateProduct,
  mode: 'scene' | 'template',
) => {
  if (mode === 'template') {
    return {
      triggerProductList: triggerProductList.map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        eventsList:
          item.eventsList?.map((e) => ({
            eventCode: e.eventCode,
            eventName: e.eventName,
            eventType: e.eventType,
            eventTypeName: e.eventTypeName,
            eventCondition: e.eventCondition,
            eventConditionValue: e.eventConditionValue,
            eventValueName: e.eventValueName,
          })) ?? [],
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrCondition: a.attrCondition,
            attrConditionValue: a.attrConditionValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        // @ts-ignore
        statusTrigger: item.statusTrigger?.map((o) => o.statusTrigger)?.join(','),
        deviceTriggerType:
          item.attributeList?.length > 0
            ? 'PROPERTY_TRIGGER'
            : item.eventsList?.length > 0
            ? 'EVENT_TRIGGER'
            : 'STATUS_TRIGGER',
      })),
      limitProductList: limitProductList.map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        eventsList:
          item.eventsList?.map((e) => ({
            eventCode: e.eventCode,
            eventName: e.eventName,
            eventType: e.eventType,
            eventTypeName: e.eventTypeName,
            eventCondition: e.eventCondition,
            eventConditionValue: e.eventConditionValue,
            eventValueName: e.eventValueName,
          })) ?? [],
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrCondition: a.attrCondition,
            attrConditionValue: a.attrConditionValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        deviceTriggerType:
          item.attributeList?.length > 0
            ? 'PROPERTY_TRIGGER'
            : item.eventsList?.length > 0
            ? 'EVENT_TRIGGER'
            : undefined,
      })),
      activeProductList: activeProductList.map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrValue: a.attrValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        serviceList: item.serviceList?.map((s) => ({
          serviceCode: s.serviceCode,
          serviceName: s.serviceName,
          serviceInputParam: s.serviceInputParam,
          // serviceOutputParam: s.serviceOutputParam,
        })),
      })),
    }
  }
  return {
    triggerProductList: triggerProductList
      .filter((item) => item.devId !== undefined)
      .map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        devId: item.devId,
        deviceId: item.deviceId,
        deviceCode: item.deviceCode,
        deviceName: item.deviceName,
        eventsList:
          item.eventsList?.map((e) => ({
            eventCode: e.eventCode,
            eventName: e.eventName,
            eventType: e.eventType,
            eventTypeName: e.eventTypeName,
            eventCondition: e.eventCondition,
            eventConditionValue: e.eventConditionValue,
            eventValueName: e.eventValueName,
          })) ?? [],
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrCondition: a.attrCondition,
            attrConditionValue: a.attrConditionValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        // @ts-ignore
        statusTrigger: item.statusTrigger?.map((o) => o.statusTrigger)?.join(','),
        deviceTriggerType:
          item.attributeList?.length > 0
            ? 'PROPERTY_TRIGGER'
            : item.eventsList?.length > 0
            ? 'EVENT_TRIGGER'
            : 'STATUS_TRIGGER',
      })),
    limitProductList: limitProductList
      .filter((item) => item.devId !== undefined)
      .map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        devId: item.devId,
        deviceId: item.deviceId,
        deviceCode: item.deviceCode,
        deviceName: item.deviceName,
        eventsList:
          item.eventsList?.map((e) => ({
            eventCode: e.eventCode,
            eventName: e.eventName,
            eventType: e.eventType,
            eventTypeName: e.eventTypeName,
            eventCondition: e.eventCondition,
            eventConditionValue: e.eventConditionValue,
            eventValueName: e.eventValueName,
          })) ?? [],
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrCondition: a.attrCondition,
            attrConditionValue: a.attrConditionValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        deviceTriggerType:
          item.attributeList?.length > 0
            ? 'PROPERTY_TRIGGER'
            : item.eventsList?.length > 0
            ? 'EVENT_TRIGGER'
            : undefined,
      })),
    activeProductList: activeProductList
      .filter((item) => item.devId !== undefined)
      .map((item) => ({
        productId: item.productId,
        productCode: item.productCode,
        productName: item.productName,
        devId: item.devId,
        deviceId: item.deviceId,
        deviceCode: item.deviceCode,
        deviceName: item.deviceName,
        attributeList:
          item.attributeList?.map((a) => ({
            attrCode: a.attrCode,
            attrName: a.attrName,
            attrValue: a.attrValue,
            attrValueName: a.attrValueName,
          })) ?? [],
        serviceList: item.serviceList?.map((s) => ({
          serviceCode: s.serviceCode,
          serviceName: s.serviceName,
          serviceInputParam: s.serviceInputParam,
          // serviceOutputParam: s.serviceOutputParam,
        })),
      })),
  }
}
