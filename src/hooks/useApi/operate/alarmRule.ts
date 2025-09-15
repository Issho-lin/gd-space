import { AlarmRule } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useMemo, useState } from 'react'

export function useAlarmConfigApi() {
  const [alarmConfigPages, setAlarmConfigPages] = useState<AlarmRule.ResAlarmConfigPages[]>([])
  const [total, setTotal] = useState(0)

  const { run: getAlarmConfigPages, loading } = useRequest(
    async (params: AlarmRule.ReqAlarmConfigPages) => {
      try {
        const res = await AlarmRule.getAlarmConfigApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setAlarmConfigPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const addAlarmConfig = useRequest(
    async (params: AlarmRule.ReqAddAlarmConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmRule.addAlarmConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const updateAlarmConfig = useRequest(
    async (params: AlarmRule.ReqUpdateAlarmConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmRule.updateAlarmConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const invokeAlarmConfig = useRequest(
    async (params: AlarmRule.ReqInvokeAlarmConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmRule.invokeAlarmConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const deleteAlarmConfig = useCallback(
    async (params: AlarmRule.ReqDeleteAlarmConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmRule.deleteAlarmConfigApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    alarmConfigPages,
    total,
    getAlarmConfigPages,
    addAlarmConfig,
    updateAlarmConfig,
    deleteAlarmConfig,
    invokeAlarmConfig,
    loading,
  }
}

export function useAlarmRuleApi() {
  const [alarmRule, setAlarmRule] = useState<AlarmRule.ResAlarmRule>()
  const { run: getAlarmRule, loading } = useRequest(
    async (params: AlarmRule.ReqAlarmRule) => {
      try {
        const res = await AlarmRule.getAlarmRuleApi(params)
        const { code, data } = res
        if (code === 200) {
          setAlarmRule(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const saveAlarmRule = useRequest(
    async (params: AlarmRule.ReqSaveAlarmRule, onSuccess?: VoidFunction) => {
      try {
        const res = await AlarmRule.saveAlarmRuleApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    alarmRule,
    getAlarmRule,
    saveAlarmRule,
    loading,
  }
}

export function useIoTDeviceApi() {
  const [productList, setProductList] = useState<OptionsType<AlarmRule.ResIotProduct>[]>([])
  const getIotProductList = useCallback(async (params: AlarmRule.ReqIotProduct) => {
    try {
      const res = await AlarmRule.getIotProductApi(params)
      const { code, data } = res
      if (code === 200) {
        setProductList(
          data.map((item) => ({
            label: item.productName,
            value: item.productCode,
            code: item.productId as any,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [deviceList, setDeviceList] = useState<OptionsType<AlarmRule.ResIotDevice>[]>([])
  const getIotDeviceList = useCallback(async (params: AlarmRule.ReqIotDevice) => {
    try {
      const res = await AlarmRule.getIotDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceList(
          data.map((item) => ({
            label: item.deviceName,
            value: item.deviceId,
            code: item.deviceCode,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    productList,
    getIotProductList,
    deviceList,
    getIotDeviceList,
  }
}

export function useAlarmTypeList(visible: boolean) {
  const {
    run: getAlarmTypeList,
    loading,
    data: alarmTypeList = [],
  } = useRequest(
    async () => {
      try {
        const res = await AlarmRule.getAlarmTypeListApi()
        if (res.code === 200) {
          return res.data
        }
        return []
      } catch (error) {
        return []
      }
    },
    { manual: true },
  )

  const alarmTypeOpts = useMemo(() => {
    return alarmTypeList.map((item) => ({
      label: item.alarmType,
      value: item.alarmCode,
      extra: item,
    }))
  }, [alarmTypeList])

  useEffect(() => {
    if (visible) {
      getAlarmTypeList()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])
  return { getAlarmTypeList, loading, alarmTypeList, alarmTypeOpts }
}
