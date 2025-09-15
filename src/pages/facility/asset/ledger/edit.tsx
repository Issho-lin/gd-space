/*
 * @Author: linqibin
 * @Date: 2023-06-21 14:45:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:48:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResAssetLedgerBaseInfo } from '@/api/facility/asset/ledger'
import { useApi, useLocation } from '@/hooks'
import { isJSON } from '@/utils/tool'
import { useEffect, useState } from 'react'
import CreateAssetLedger from './create'

function reconcileClassify(
  classificationList: ResAssetLedgerBaseInfo['classificationList'],
  ids: number[] = [],
) {
  for (const item of classificationList) {
    ids.push(item.id)
    if (item.children) {
      reconcileClassify(item.children, ids)
    }
  }
}

const EditAssetLedger: React.FC = () => {
  const {
    AssetLedger: { useAssetLedgerDetail },
  } = useApi('Facility')
  const { getAssetLedgerBaseInfo, ledgerBaseInfo } = useAssetLedgerDetail()

  const {
    query: { id },
  } = useLocation<{ id: number }>()

  useEffect(() => {
    if (!id) return
    getAssetLedgerBaseInfo({
      id: +id,
    })
  }, [getAssetLedgerBaseInfo, id])

  const [defaultValues, setDefaultValues] = useState<any>()

  useEffect(() => {
    console.log(ledgerBaseInfo)
    if (!ledgerBaseInfo) {
      return
    }
    const classificationIds: number[] = []
    reconcileClassify(ledgerBaseInfo.classificationList ?? [], classificationIds)

    const extendedInfo = {}

    if (ledgerBaseInfo.extendedInfo && isJSON(ledgerBaseInfo.extendedInfo)) {
      JSON.parse(ledgerBaseInfo.extendedInfo)?.forEach((item: any) => {
        const key = Object.keys(item ?? {}).find((k) => k !== 'id' && k !== 'name' && k !== 'type')
        if (key) {
          Object.assign(extendedInfo, {
            [key]: !item.id ? item[key] : { label: item[key], id: item.id },
          })
        }
      })
    }
    if (ledgerBaseInfo.extendedInfoAttachmentList?.length) {
      ledgerBaseInfo.extendedInfoAttachmentList.forEach((item) => {
        Object.assign(extendedInfo, {
          [item.key]: ledgerBaseInfo.imagePath + item.url,
        })
      })
    }
    console.log(extendedInfo, classificationIds)

    setDefaultValues({
      baseInfo: {
        projectId: ledgerBaseInfo.projectId,
        deviceName: ledgerBaseInfo.deviceName,
        deviceNumber: ledgerBaseInfo.deviceNumber,
        modelNumber: ledgerBaseInfo.modelNumber,
        assetStatusId: ledgerBaseInfo.assetStatusId,
        cost: ledgerBaseInfo.cost,
        purchaseMode:
          ledgerBaseInfo.purchaseMode !== null ? +ledgerBaseInfo.purchaseMode : undefined,
        space: ledgerBaseInfo.space !== null ? +ledgerBaseInfo.space : undefined,
        location: ledgerBaseInfo.location,
        remark: ledgerBaseInfo.remark,
        brandId: ledgerBaseInfo.brandId !== null ? +ledgerBaseInfo.brandId : undefined,
        classificationIds,
        assetImage:
          ledgerBaseInfo.assetImage && isJSON(ledgerBaseInfo.assetImage)
            ? JSON.parse(ledgerBaseInfo.assetImage)
            : [],
      },
      relatedDeviceList: ledgerBaseInfo.productDeviceList?.map((item) => ({
        ...item,
        isRelated: true,
      })),
      relatedSparePartsVOList: ledgerBaseInfo.relatedSparePartsVOList,
      extendedInfo,
      auditStatus: ledgerBaseInfo.auditStatus,
      imagePath: ledgerBaseInfo.imagePath,
    })
  }, [ledgerBaseInfo])

  return <CreateAssetLedger defaultValues={defaultValues} />
}
export default EditAssetLedger
