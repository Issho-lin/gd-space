import { useApi } from '@hooks'
import dayjs from 'dayjs'
import { useCallback, useMemo, useState } from 'react'

interface IProps {
  isInvadeAlarm: boolean
  onCloseFinish?: () => void
  openData: any
  onForwardFinish?: () => void
}

export function useCloseAlarm({ isInvadeAlarm, onCloseFinish, openData, onForwardFinish }: IProps) {
  // 入侵告警
  const {
    InvadeAlarm: { useInvadeAlarmApi },
  } = useApi('Integration')
  const { cancelInvadeAlarm, canLoading } = useInvadeAlarmApi()

  const { useAlarmToWorkOrder } = useApi('AlarmCenter')

  const { dispatchAlarmToWorkOrder, dispatchAlarmToWorkOrderStatus } = useAlarmToWorkOrder()

  //其他告警
  const {
    Elevator: { useRemoveAlarmApi },
  } = useApi('Integration')

  const { removeAlarm, loading: removeLoading } = useRemoveAlarmApi()

  const forwardLoading = useMemo(() => {
    return dispatchAlarmToWorkOrder.loading || dispatchAlarmToWorkOrderStatus.loading
  }, [dispatchAlarmToWorkOrder.loading, dispatchAlarmToWorkOrderStatus.loading])

  const [showAlarm, setShowAlarm] = useState(false)
  const [showWork, setShowWork] = useState(false)
  const [closeAlarmId, setCloseAlarmId] = useState<any>()
  const closeFinish = useCallback(() => {
    setShowAlarm(false)
    setCloseAlarmId(undefined)
    onCloseFinish?.()
    // onSearch()
  }, [onCloseFinish])

  const onAlarmFinish = useCallback(
    (values) => {
      console.log(values, '111')
      const params = {
        fireAlarmReasons: parseInt(values.alarmReasonType, 10),
        fireAlarmReasonsDesc: values.alarmReason,
        fireAlarmReasonsRemak: values.illustrate,
        id: closeAlarmId,
      }
      if (isInvadeAlarm) {
        cancelInvadeAlarm(
          {
            ...params,
          },
          () => {
            closeFinish()
          },
        )
      } else {
        removeAlarm(
          {
            ...params,
          },
          () => {
            closeFinish()
          },
        )
      }
    },
    [cancelInvadeAlarm, closeAlarmId, closeFinish, isInvadeAlarm, removeAlarm],
  )

  const onSubmitForward = async (value: any) => {
    const params = {
      ...value,
      projectId: openData.projectId,
      projectName: openData.projectName,
      buildingId: openData.buildingId,
      buildingName: openData.buildingName,
      floorId: openData.floorId,
      floorName: openData.floorName,
      installAddress: openData.installAddress,
      alarmData: openData.alarmData,
      alarmTime: dayjs(openData.alarmTime).format('YYYY-MM-DD HH:mm:ss'),
      alarmLevel: openData.alarmLevel,
      alarmProperty: openData.alarmProperty,
      alarmPropertyName: openData.alarmPropertyName,
      alarmThreshold: openData.alarmThreshold,
      deviceId: openData.deviceId,
      deviceCode: openData.deviceCode,
      deviceName: openData.deviceName,
      categoryId: openData.categoryId,
      categoryName: openData.categoryName,
      // content,
      alarmTypeName: openData.alarmTypeName,
      warningSource: openData.warningSource,
    }
    delete params.orderTmp
    delete params._content
    // setIsLoading(true)
    const res = await dispatchAlarmToWorkOrder.runAsync(params)
    if (!res) return
    dispatchAlarmToWorkOrderStatus.run(
      {
        id: openData.id,
        workOrderId: res,
        type: isInvadeAlarm ? 1 : 2,
      },
      () => {
        // setPage((p) => ({ ...p }))
        setShowWork(false)
        onForwardFinish?.()
        // setIsLoading(false)
      },
    )
  }

  return {
    showAlarm,
    setShowAlarm,
    setCloseAlarmId,
    canLoading,
    removeLoading,
    onAlarmFinish,
    showWork,
    setShowWork,
    onSubmitForward,
    forwardLoading,
  }
}
