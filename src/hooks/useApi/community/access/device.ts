/*
 * @Author: linqibin
 * @Date: 2022-01-17 08:53:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 16:46:33
 * @Description: 门禁设备api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AccessDevice } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAccessDeviceApi() {
  const [statistic, setStatistic] = useState<AccessDevice.DeviceStatisType>({
    total: 0,
    onLine: 0,
    offLine: 0,
    notActive: 0,
  })
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<AccessDevice.ListType[]>([])
  // 查询设备统计
  const fetchDeviceStatistic = useCallback(async () => {
    try {
      const res = await AccessDevice.fetchDeviceStatisticApi()
      const { code, data } = res
      if (code === 200) {
        setStatistic(data)
      }
    } catch (err) {}
  }, [])
  // 查询设备列表
  const { run: fetchDeviceList, loading } = useRequest(
    async (params: AccessDevice.FetchListParams) => {
      try {
        const res = await AccessDevice.fetchDeviceListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(
            data.data.map((item) => ({
              ...item,
              key: item.id,
              bindStatus: !!item.buildId ? 1 : 0,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 绑定/编辑
  const { run: dispatchSaveOrUpdateDevice, loading: confirmLoading } = useRequest(
    async (
      params: AccessDevice.SaveOrUpdateDeviceParams,
      type?: 'edit' | 'bind',
      onSuccess?: () => void,
    ) => {
      try {
        let dispatch = AccessDevice.saveDeviceApi
        if (type === 'edit') {
          dispatch = AccessDevice.updateDeviceApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 解绑
  const dispatchReleaseDevice = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await AccessDevice.releaseDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 开关
  const { runAsync: remoteOpenAccess, loading: openLoading } = useRequest(
    async (params: AccessDevice.ReqRemoteOpenAccess, onSuccess?: VoidFunction) => {
      try {
        const res = await AccessDevice.remoteOpenAccessApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    statistic,
    fetchDeviceStatistic,
    total,
    deviceList,
    fetchDeviceList,
    dispatchSaveOrUpdateDevice,
    dispatchReleaseDevice,
    remoteOpenAccess,
    loading,
    confirmLoading,
    openLoading,
  }
}

export function useAccessGrantedApi() {
  const [clientTotal, setClientTotal] = useState(0)
  const [clientList, setClientList] = useState<AccessDevice.GrantedListType[]>([])
  const [staffTotal, setStaffTotal] = useState(0)
  const [staffList, setStaffList] = useState<AccessDevice.GrantedListType[]>([])
  const [temporaryTotal, setTemporaryTotal] = useState(0)
  const [temporaryList, setTemporaryList] = useState<AccessDevice.GrantedListType[]>([])
  const [enterpriseStaffTotal, setEnterpriseStaffTotal] = useState(0)
  const [enterpriseStaffList, setEnterpriseStaffList] = useState<AccessDevice.GrantedListType[]>([])
  // 已授权住户
  const { run: fetchGrantedClientList, loading: clientLoading } = useRequest(
    async (params: AccessDevice.FetchGrantedListParams) => {
      try {
        const res = await AccessDevice.fetchGrantedClientListApi(params)
        const { code, data } = res
        if (code === 200) {
          setClientTotal(data.total)
          setClientList(
            data.data.map((item) => ({
              ...item,
              key: item.userId,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 已授权员工
  const { run: fetchGrantedStaffList, loading: staffLoading } = useRequest(
    async (params: AccessDevice.FetchGrantedListParams) => {
      try {
        const res = await AccessDevice.fetchGrantedStaffListApi(params)
        const { code, data } = res
        if (code === 200) {
          setStaffTotal(data.total)
          setStaffList(
            data.data.map((item) => ({
              ...item,
              key: item.userId,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 已授权企业员工
  const { run: fetchGrantedEnterpriseStaffList, loading: enterpriseStaffLoading } = useRequest(
    async (params: AccessDevice.FetchGrantedListParams) => {
      try {
        const res = await AccessDevice.fetchGrantedEnterpriseStaffListApi(params)
        const { code, data } = res
        if (code === 200) {
          setEnterpriseStaffTotal(data.total)
          setEnterpriseStaffList(
            data.data.map((item) => ({
              ...item,
              key: item.userId,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 已授权临时员工
  const { run: fetchGrantedTemporaryList, loading: tempLoading } = useRequest(
    async (params: AccessDevice.FetchGrantedListParams) => {
      try {
        const res = await AccessDevice.fetchGrantedTemporaryListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTemporaryTotal(data.total)
          setTemporaryList(
            data.data.map((item) => ({
              ...item,
              key: item.userId,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 解除授权
  const dispatchRevokeAuth = useCallback(
    async (params: AccessDevice.RevokeAuthParams, onSuccess?: () => void) => {
      try {
        const res = await AccessDevice.revokeAuthApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    clientList,
    clientTotal,
    fetchGrantedClientList,
    staffList,
    staffTotal,
    fetchGrantedStaffList,
    temporaryTotal,
    temporaryList,
    fetchGrantedTemporaryList,
    dispatchRevokeAuth,
    clientLoading,
    staffLoading,
    tempLoading,
    fetchGrantedEnterpriseStaffList,
    enterpriseStaffLoading,
    enterpriseStaffList,
    enterpriseStaffTotal,
  }
}

export function useAccessBuildDeviceApi() {
  const [buildDevice, setBuildDevice] = useState<AccessDevice.BuildDeviceType[]>([])
  // 项目设备空间
  const fetchBuildDevice = useCallback(async (params: AccessDevice.FetchBuildDeviceParams) => {
    try {
      const res = await AccessDevice.fetchBuildDeviceApi(params)
      const { code, data } = res
      if (code === 200) {
        setBuildDevice(
          data.map((item) => ({
            buildId: item.buildId,
            buildName: item.buildName,
            houseName: item.houseName,
            thirdPartyHouseCode: item.thirdPartyHouseCode,
            checked: item.checked,
            accessType: item.accessType,
          })),
        )
      }
    } catch (err) {}
  }, [])
  return {
    buildDevice,
    setBuildDevice,
    fetchBuildDevice,
  }
}

export function useAccessBuildDeviceNewApi() {
  const [buildDevice, setBuildDevice] = useState<AccessDevice.BuildDeviceType[]>([])
  const [supportCard, setSupportCard] = useState(false)
  const [icCardNo, setIcCardNo] = useState('')
  const [authType, setAuthType] = useState<number>()
  // 项目设备空间
  const { runAsync: fetchBuildDevice, loading } = useRequest(
    async (params: AccessDevice.FetchBuildDeviceParams) => {
      try {
        const res = await AccessDevice.fetchBuildDeviceNewApi(params)
        const { code, data } = res
        if (code === 200) {
          setBuildDevice(
            data.spaceList.map((item) => ({
              buildId: item.buildId,
              buildName: item.buildName,
              houseName: item.houseName,
              thirdPartyHouseCode: item.thirdPartyHouseCode,
              checked: item.checked,
              accessType: item.accessType,
            })),
          )
          setSupportCard(data.supportCard)
          setIcCardNo(data.icCardNo)
          setAuthType(data.authType)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    buildDevice,
    setBuildDevice,
    fetchBuildDevice,
    supportCard,
    setSupportCard,
    icCardNo,
    setIcCardNo,
    authType,
    loading,
  }
}

export function useAccessDevicePwdApi() {
  const [password, setPassword] = useState('')
  // 查看密码
  const fetchDevicePwd = useCallback(async (params: AccessDevice.AccessPwdParams) => {
    try {
      const res = await AccessDevice.fetchAccessPwdApi(params)
      console.log(res)
      const { code, data } = res
      if (code === 200) {
        setPassword(data)
      }
    } catch (err) {}
  }, [])
  // 下发密码
  const { run: dispatchDevicePwd, loading } = useRequest(
    async (
      params: AccessDevice.AccessPwdParams & { fixPassword: string },
      onSuccess?: () => void,
    ) => {
      try {
        const res = await AccessDevice.dispatchAccessPwdApi(params)
        console.log(res)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 重置密码
  const { run: dispatchResetAccessPwd, loading: resetLoading } = useRequest(
    async (params: AccessDevice.AccessPwdParams, onSuccess?: () => void) => {
      try {
        const res = await AccessDevice.dispatchResetAccessPwdApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    fetchDevicePwd,
    dispatchDevicePwd,
    password,
    dispatchResetAccessPwd,
    loading,
    resetLoading,
  }
}
