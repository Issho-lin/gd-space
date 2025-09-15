/*
 * @Author: linqibin
 * @Date: 2023-03-15 09:55:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-17 11:15:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { SecurityIoc } from '@/api/integration'

export function useSecurityIocApi() {
  /** 安防大屏获取项目信息 */
  const [projectInfo, setProjectInfo] = useState<SecurityIoc.ProjectType>({
    projectName: '--',
    projectArea: 0,
    projectAddress: '--',
  })
  const fetchProjectInfo = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchProjectInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setProjectInfo(data)
      }
    } catch (error) {}
  }, [])

  /** 安防大屏设备概况 */
  const [devSituation, setDevSituation] = useState([
    {
      name: '在线数',
      value: 0,
    },
    // {
    //   name: '异常率',
    //   value: 0,
    // },
    {
      name: '离线数',
      value: 0,
    },
  ])
  const [online, setOnline] = useState(0)
  const fetchDeviceSituation = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchDeviceSituationApi(params)
      const { code, data } = res
      if (code === 200) {
        setOnline(data.onLine)
        setDevSituation([
          {
            name: '在线数',
            value: data.onLine,
          },
          // {
          //   name: '异常率',
          //   value: data.abnormal,
          // },
          {
            name: '离线数',
            value: data.offLine,
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 安防大屏设备分类统计数据 */
  const [deviceType, setDeviceType] = useState<
    {
      name: string
      value: number
    }[]
  >([])
  const fetchDeviceTypeCount = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchDeviceTypeCountApi(params)
      const { code, data } = res
      console.log(res)
      if (code === 200) {
        setDeviceType(data)
      }
    } catch (error) {}
  }, [])

  /** 安防大屏车场数据 */
  const [parkingData, setParkingData] = useState([
    {
      label: '车场总数',
      value: '--',
    },
    {
      label: '车流量',
      value: '--',
    },
    {
      label: '车位总数',
      value: '--',
    },
  ])
  const fetchParkingData = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchParkingDataApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkingData([
          {
            label: '车场总数',
            value: (data.parkingTotal ?? 0).toLocaleString(),
          },
          {
            label: '车流量',
            value: (data.carFlow ?? 0).toLocaleString(),
          },
          {
            label: '车位总数',
            value: (data.parkingLot ?? 0).toLocaleString(),
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 安防大屏车行数据 */
  const [carXAxis, setCarXAxis] = useState<string[]>([])
  const [inFlow, setInflow] = useState<number[]>([])
  const [outFlow, setOutFlow] = useState<number[]>([])
  const fetchCarFlow = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchCarFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setCarXAxis(data.inFlow.map((item) => item.xpos))
        setInflow(data.inFlow.map((item) => item.flow))
        setOutFlow(data.outFlow.map((item) => item.flow))
      }
    } catch (error) {}
  }, [])

  /** 安防大屏门禁数据 */
  const [accessInfo, setAccessInfo] = useState([
    {
      label: '门禁总数',
      value: '--',
    },
    {
      label: '大门门禁数',
      value: '--',
    },
    {
      label: '楼栋门禁数',
      value: '--',
    },
  ])
  const fetchAccessInfo = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchAccessInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setAccessInfo([
          {
            label: '门禁总数',
            value: (data.total ?? 0).toLocaleString(),
          },
          {
            label: '大门门禁数',
            value: (data.doorNum ?? 0).toLocaleString(),
          },
          {
            label: '楼栋门禁数',
            value: (data.buildNum ?? 0).toLocaleString(),
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 安防大屏人形数据 */
  const [personXAxis, setPersonXAxis] = useState<string[]>([])
  const [personFlow, setPersonFlow] = useState<number[]>([])
  const fetchPersonFlow = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchPersonFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setPersonXAxis(data.map((item) => item.xpos))
        setPersonFlow(data.map((item) => item.flow))
      }
    } catch (error) {}
  }, [])

  /** 安防大屏告警统计数据 */
  const [warnNum, setWarnNum] = useState([
    {
      label: '告警总数',
      value: '--',
    },
    {
      label: '已处理',
      value: '--',
    },
    {
      label: '待处理',
      value: '--',
    },
  ])
  const fetchWarnNum = useCallback(async (params: { projectId: number; type: number }) => {
    try {
      const res = await SecurityIoc.fetchWarnNumApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarnNum([
          {
            label: '告警总数',
            value: data.total.toLocaleString(),
          },
          {
            label: '已处理',
            value: data.treatedNum.toLocaleString(),
          },
          {
            label: '待处理',
            value: data.untreatedNum.toLocaleString(),
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 安防大屏实时告警列表 */
  const [warnList, setWarnList] = useState<SecurityIoc.WarnListType[]>([])
  const fetchWarnList = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchWarnListApi(params)
      const { code, data } = res
      if (code === 200) {
        setWarnList(data)
      }
    } catch (error) {}
  }, [])

  const [statusCount, setStatusCount] = useState([
    {
      label: '设备总数',
      value: '--',
    },
    {
      label: '离线设备',
      value: '--',
    },
    // {
    //   label: '故障',
    //   value: '--',
    // },
    {
      label: '异常警告',
      value: '--',
    },
  ])
  const fetchDeviceStatusCount = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchDeviceStatusCountApi(params)
      const { code, data } = res
      if (code === 200) {
        setStatusCount([
          {
            label: '设备总数',
            value: (data.total || 0).toLocaleString(),
          },
          {
            label: '离线设备',
            value: (data.offLine || 0).toLocaleString(),
          },
          // {
          //   label: '故障',
          //   value: (data.hitch || 0).toLocaleString(),
          // },
          {
            label: '异常警告',
            value: (data.abnormal || 0).toLocaleString(),
          },
        ])
      }
    } catch (error) {}
  }, [])

  /** 视频设备信息 */
  const [cameraList, setCameraList] = useState<SecurityIoc.CameraType[]>([])
  const fetchCameraList = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await SecurityIoc.fetchCameraListApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setCameraList(data)
      }
    } catch (error) {}
  }, [])
  return {
    projectInfo,
    fetchProjectInfo,
    online,
    devSituation,
    fetchDeviceSituation,
    deviceType,
    fetchDeviceTypeCount,
    parkingData,
    fetchParkingData,
    carXAxis,
    inFlow,
    outFlow,
    fetchCarFlow,
    accessInfo,
    fetchAccessInfo,
    personXAxis,
    personFlow,
    fetchPersonFlow,
    warnNum,
    fetchWarnNum,
    warnList,
    fetchWarnList,
    fetchDeviceStatusCount,
    statusCount,
    fetchCameraList,
    cameraList,
  }
}
