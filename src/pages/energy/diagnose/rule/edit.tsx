/*
 * @Author: linqibin
 * @Date: 2023-04-26 10:10:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 15:00:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useNavigate } from 'react-router-dom'
import CreateScene from './create'
import { useApi, useLocation } from '@hooks'
import { useEffect, useMemo } from 'react'
import dayjs from 'dayjs'
import { EXCUTE_TYPE, LIMIT_TYPE } from './create/fields/const'
import { isJSON } from '@/utils/tool'

type QueryType = {
  sceneId: number
}

export default function () {
  const navigate = useNavigate()
  const { useEnergySceneApi } = useApi('EnergyException')
  const { getEnergySceneDetail, sceneDetail, updateEnergyScene, updateLoading } =
    useEnergySceneApi()

  const {
    query: { sceneId },
  } = useLocation<QueryType>()

  useEffect(() => {
    getEnergySceneDetail({ sceneId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneId])

  const defaultData = useMemo(() => {
    if (!sceneDetail) {
      return null
    }
    return {
      sceneName: sceneDetail.sceneName,
      sceneDesc: sceneDetail.sceneDesc,
      trigger: sceneDetail.triggerList?.map((item) => {
        const res: any = {}
        Object.entries(item).forEach(([key, value]) => {
          console.log(key, value)
          if (value) {
            res[key] = value
          }
        })
        return res
      }),
      limit: sceneDetail.conditionList?.map((item) => {
        const res: any = {}
        Object.entries(item).forEach(([key, value]) => {
          console.log(key, value)
          if (value) {
            res[key] = value
          }
        })
        if (res.limitStartTime && res.limitEndTime) {
          res.limitTime = [dayjs(res.limitStartTime, 'HH:mm'), dayjs(res.limitEndTime, 'HH:mm')]
        }
        if (res.startDayTime && res.endDayTime) {
          res.dayTime = [dayjs(res.startDayTime), dayjs(res.endDayTime)]
        }
        if (res.conditionType === LIMIT_TYPE.DEVICE) {
          res.productLevel = []
          if (res.categoryId) {
            res.productLevel.push(res.categoryId)
          }
          if (res.subCategoryId) {
            res.productLevel.push(res.subCategoryId)
          }
          if (res.productId) {
            res.productLevel.push(res.productId)
          }
        }
        if (res.timeWeek) {
          res.timeWeek = res.timeWeek.split(',')
        }
        if (res.attrConditionValue) {
          res.attrValue = res.attrConditionValue
        }
        return res
      }),
      excute: [
        ...sceneDetail.activeDeviceList?.map((item) => {
          let res: any = { excuteType: EXCUTE_TYPE.DEVICE }
          Object.entries(item).forEach(([key, value]) => {
            console.log(key, value)
            if (value) {
              res[key] = value
            }
          })
          res.productLevel = []
          if (res.categoryId) {
            res.productLevel.push(res.categoryId)
          }
          if (res.subCategoryId) {
            res.productLevel.push(res.subCategoryId)
          }
          if (res.productId) {
            res.productLevel.push(res.productId)
          }
          if (isJSON(res.serviceInputParam)) {
            const serviceInputParam = JSON.parse(res.serviceInputParam)
            res = {
              ...res,
              ...serviceInputParam,
            }
          }
          console.log(res)
          return res
        }),
        ...sceneDetail.activeNoticeList?.map((item) => {
          const res: any = { excuteType: EXCUTE_TYPE.ALARM_NOTICE }
          Object.entries(item).forEach(([key, value]) => {
            console.log(key, value)
            if (value) {
              res[key] = value
            }
          })
          if (res.displayMethod) {
            res.displayMethod = res.displayMethod.split(',')
          }
          if (res.pushLevel) {
            const pushLevelName = res.pushLevelName?.split(',')
            res.pushLevel = res.pushLevel?.split(',')?.map((p, i) => ({
              value: Number(p),
              label: pushLevelName[i],
            }))
          }
          if (res.notifyUserList) {
            res.notifyUserIdList = res.notifyUserList.map((u) => u.userId)
            res.notifyUserList = JSON.stringify(res.notifyUserList)
          }
          return res
        }),
      ],
    }
  }, [sceneDetail])

  const onSubmit = (params: any) => {
    updateEnergyScene(
      {
        ...params,
        sceneId,
      },
      () => {
        navigate(-1)
      },
    )
  }

  return (
    <CreateScene defaultData={defaultData} onSubmit={onSubmit} confirmLoading={updateLoading} />
  )
}
