/*
 * @Author: linqibin
 * @Date: 2022-02-24 14:45:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 17:58:07
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { ParkCard } from '@/api/community'
import {
  CredentialsTypes,
  Genders,
  ParkCardPackageBase,
  ParkCardPackageCycle,
} from '@/assets/define/const'
import { useRequest } from 'ahooks'

export function useParkCardPackageApi() {
  const [packageList, setPackageList] = useState<ParkCard.PackageListType[]>([])
  const [total, setTotal] = useState(0)
  const [packageOptions, setPackageOptions] = useState<ParkCard.PackageOptionsType[]>([])

  const { run: fetchPackageList, loading } = useRequest(async (params: ParkCard.FetchPackageListParams) => {
    try {
      const res = await ParkCard.fetchPackageListApi(params)
      const { code, data } = res
      if (code === 200) {
        setPackageList(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdatePackage, loading: confirmLoading } = useRequest(
    async (params: ParkCard.AddOrUpdatePackageParams, onSuccess?: () => void) => {
      try {
        let dispatch = ParkCard.addPackageApi
        if (params.id) {
          dispatch = ParkCard.updatePackageApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeletePackage = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.deletePackageApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const fetchPackageOptions = useCallback(
    async (params: { projectId?: number; parkingLotId?: number }) => {
      try {
        let res
        const { projectId, parkingLotId } = params
        if (!projectId) {
          return
        }
        if (!parkingLotId) {
          res = await ParkCard.fetchPackageOptionsByProjectApi({ projectId })
        } else {
          res = await ParkCard.fetchPackageOptionsByParkLotApi({ parkingLotId, projectId })
        }
        if (res?.code === 200) {
          const { data } = res
          setPackageOptions(data)
        }
      } catch (err) {}
    },
    [],
  )
  return {
    packageList,
    total,
    fetchPackageList,
    dispatchAddOrUpdatePackage,
    dispatchDeletePackage,
    fetchPackageOptions,
    packageOptions,
    setPackageOptions,
    loading,
    confirmLoading
  }
}

export function useParkCardRegisterApi() {
  const [cardList, setCardList] = useState<ParkCard.CardListType[]>([])
  const [cardTotal, setCardTotal] = useState(0)
  const [cardDetail, setCardDetail] = useState<ParkCard.CardListType>()
  const [userList, setUserList] = useState<ParkCard.MiddleUserType[]>([])
  const [cardStatis, setCardStatis] = useState<ParkCard.StatisticsType>({
    amount: 0,
    cardCt: 0,
  })

  const { run: fetchCardList, loading } = useRequest(async (params: ParkCard.FetchCardListParams) => {
    try {
      const res = await ParkCard.fetchParkCardListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCardTotal(data.total)
        setCardList(
          data.data.map((item) => {
            let packageBaseName = ''
            let purchasableCount = ''
            if (typeof item.packagePrice === 'number' && typeof item.packageCycle === 'number') {
              packageBaseName = `¥${item.packagePrice}元/${
                ParkCardPackageBase.find((p) => p.value === item.packageBase)?.label
              }`
            }
            if (item.minNum && item.maxNum) {
              purchasableCount = `${item.minNum}~${item.maxNum}`
            }
            return {
              ...item,
              packageBaseName,
              packageCycleName: ParkCardPackageCycle.find((p) => p.value === item.packageCycle)
                ?.label,
              purchasableCount,
            }
          }),
        )
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchAddCard, loading: addLoading } = useRequest(
    async (params: ParkCard.AddCardParams, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.AddCardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { runAsync: fetchCardDetail, loading: detailLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await ParkCard.fetchCardDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setCardDetail(data)
        return data
      }
    } catch (err) {}
  }, { manual: true })

  const fetchMiddleUser = useCallback(async (params?: { searchKey: string }) => {
    try {
      const res = await ParkCard.fetchMiddleUserApi(params)
      const { code, data } = res
      if (code === 200) {
        // console.log(data)
        setUserList(
          data.map((item) => ({
            ...item,
            genderName: Genders.find((g) => g.value === item.gender)?.label,
            userCertificateTypeName: CredentialsTypes.find(
              (c) => c.value === item.userCertificateType,
            )?.label,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const { run: dispatchDelayCard, loading: delayLoading } = useRequest(
    async (params: ParkCard.DelayCardParams, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.delayCardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: dispatchChangeCard, loading: changeLoading } = useRequest(
    async (params: ParkCard.ChangeCardParams, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.changeCardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: dispatchCancelCard, loading: cancelLoading } = useRequest(
    async (param: { cardId: number }, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.cancelCardApi(param)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const fetchCardStatis = useCallback(async (params: ParkCard.StatisticsParams) => {
    try {
      const res = await ParkCard.statisticsCardApi(params)
      const { code, data } = res
      if (code === 200) {
        setCardStatis(data)
      }
    } catch (err) {}
  }, [])

  const { run: dispatchSyncCard, loading: syncLoading } = useRequest(
    async (params: { projectId: number }, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.syncCardInfoApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
   { manual: true }
  )

  const { run: dispatchSyncOneCard, loading: syncOneLoading } = useRequest(
    async (params: { cardId: number }, onSuccess?: () => void) => {
      try {
        const res = await ParkCard.syncOneCardInfoApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchCardList,
    cardList,
    cardTotal,
    dispatchAddCard,
    fetchCardDetail,
    cardDetail,
    fetchMiddleUser,
    userList,
    setUserList,
    dispatchDelayCard,
    dispatchChangeCard,
    dispatchCancelCard,
    fetchCardStatis,
    cardStatis,
    dispatchSyncCard,
    dispatchSyncOneCard,
    loading,
    addLoading,
    detailLoading,
    changeLoading,
    cancelLoading,
    delayLoading,
    syncLoading,
    syncOneLoading
  }
}
