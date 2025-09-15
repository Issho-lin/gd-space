/*
 * @Author: liuyue
 * @Date: 2022-05-30 12:18:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 16:48:12
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import OrgProject from './org/project'
import OrgDevice from './org/device'
import OrgAlarm from './org/alarm'
import OrgAccess from './org/access'
import OrgPark from './org/park'
import OrgIncome from './org/income'
import OrgErrorLog from './org/errorLog'

import ProjectCommunity from './project/community'
import ProjectAlarm from './project/alarm'
import ProjectDevice from './project/device'
import ProjectEnergy from './project/energy'
import ProjectAccess from './project/access'
// import ProjectOrder from './project/order'
import FocusDevice from './project/focusDevice/index'

import Statis from './statis'

import { useCallback, useMemo, useState } from 'react'
import { useProjAlarm, useProjectInfo, useProjIncome } from './hooks/useProjectApi'
import { useOrgDevice, useIncome, useOrgAlarm } from './hooks/useOrgApi'

import { useWebSocket } from '@/components/socket'
import host from '@/api/host'
import { useAuth } from '@/hooks'
import { EventEmitter } from '@/utils/events'
import { useUserResStore } from '@store/user'
import { requireImage } from '@/utils/tool'

const emitter = new EventEmitter()
window.emitter = emitter

export function useBoxInfo(orgType: number) {
  const { communityData, deviceData, setDeviceStatis } = useProjectInfo(orgType)
  const { orgDeviceData, orgDevicePie } = useOrgDevice(orgType)
  const { incomeLine, incomePie, incomeTotal } = useIncome(orgType)
  const { projIncomeLine, projIncomePie, setProjIncomeChart } = useProjIncome(orgType)
  const { changeAlarmType, alarmType, alarmStatis, alarmList, setAlarmList, setAlarmStatis } =
    useProjAlarm(orgType)
  const { changeOrgAlarmType, orgAlarmType, orgAlarmStatis, orgAlarmChart } = useOrgAlarm(orgType)

  // const { curOrg } = useModel('useOrgRes')
  const curOrg = useUserResStore(state => state.curOrg)

  const { userId } = useAuth()

  const [abnormalInfoList] = useState()
  const [focusDevice, setFocusDevice] = useState<any[]>()

  const onSocketOpen = useCallback(
    (ws: WebSocket) => {
      if (!curOrg.orgId) {
        return
      }
      if (orgType === 0) {
        ws.send(`iocProject-${curOrg.orgId}`)
      } else {
        ws.send(`iocORG-${curOrg.orgId}`)
      }
    },
    [curOrg.orgId, orgType],
  )

  const onSocketMessage = useCallback(
    (evt) => {
      console.log(evt)
      try {
        const { type, msg } = evt
        if (type === 'iocProject') {
          const {
            alarmStatist: { security, ...alarmRest },
            monthIncome,
            ...rest
          } = JSON.parse(msg)
          if (alarmType === 1) {
            // 异常告警列表-今日
            setAlarmList(security)
            // 异常告警统计-今日
            setAlarmStatis(alarmRest)
          }
          // 运营收入
          if (monthIncome) {
            setProjIncomeChart(monthIncome)
          }
          // 设备概览
          setDeviceStatis(rest)
        } else if (type === 'iocDeviceFocus') {
          setFocusDevice(JSON.parse(msg))
        } else if (type === 'iocORG') {
          emitter.emit('iocORG', true)
        }
      } catch (err) {}
    },
    [alarmType, setAlarmList, setAlarmStatis, setDeviceStatis, setProjIncomeChart],
  )

  useWebSocket({
    url: `${host.ws}://${host.target}/iocSocket/${userId}`,
    onOpen: onSocketOpen,
    onMessage: onSocketMessage,
  })

  const boxInfo = useMemo(() => {
    return {
      1: {
        //集团
        LT: {
          height: '13.6vw',
          title: '项目数量',
          unit: '个',
          comp: <OrgProject />,
          bgi: requireImage('/src/assets/img/ioc/LT1.png'),
        },
        LC: {
          height: '18.3vw',
          title: '设备概况',
          unit: '台',
          comp: <OrgDevice statis={orgDeviceData} chartData={orgDevicePie} />,
          bgi: requireImage('/src/assets/img/ioc/LC1.png'),
        },
        LB: {
          height: '18.43vw',
          title: '异常告警',
          comp: (
            <OrgAlarm
              statis={orgAlarmStatis}
              chartData={orgAlarmChart}
              onChange={changeOrgAlarmType}
              active={orgAlarmType}
            />
          ),
          bgi: requireImage('/src/assets/img/ioc/LB1.png'),
        },
        RT: {
          height: '22.66vw',
          title: '运营收入分析',
          unit: '元',
          comp: <OrgIncome total={incomeTotal} pie={incomePie} line={incomeLine} />,
          bgi: requireImage('/src/assets/img/ioc/RT1.png'),
        },
        RC: {
          height: '13.85vw',
          title: '人行趋势',
          comp: <OrgAccess />,
          bgi: requireImage('/src/assets/img/ioc/RC1.png'),
        },
        RB: {
          height: '13.85vw',
          title: '车行趋势',
          comp: <OrgPark />,
          bgi: requireImage('/src/assets/img/ioc/RC1.png'),
        },
        B: {
          height: '13.25vw',
          title: '实时异常记录',
          comp: <OrgErrorLog data={abnormalInfoList} />,
        },
        C: {
          comp: (
            <Statis type={orgType} incomeTotal={incomeTotal} deviceTotal={orgDeviceData.total} />
          ),
        },
      },
      2: {
        //片区
        LT: {
          height: '18.33vw',
          title: '设备概况',
          unit: '台',
          comp: <OrgDevice statis={orgDeviceData} chartData={orgDevicePie} />,
          bgi: requireImage('/src/assets/img/ioc/LC1.png'),
        },
        LC: {
          height: '13.6vw',
          title: '能耗趋势分析',
          comp: <ProjectEnergy type={orgType} />,
          bgi: requireImage('/src/assets/img/ioc/LT1.png'),
        },
        LB: {
          height: '18.43vw',
          title: '异常告警',
          comp: (
            <OrgAlarm
              statis={orgAlarmStatis}
              chartData={orgAlarmChart}
              onChange={changeOrgAlarmType}
              active={orgAlarmType}
            />
          ),
          bgi: requireImage('/src/assets/img/ioc/LB1.png'),
        },
        RT: {
          height: '22.66vw',
          title: '运营收入分析',
          unit: '元',
          comp: <OrgIncome total={incomeTotal} pie={incomePie} line={incomeLine} />,
          bgi: requireImage('/src/assets/img/ioc/RT1.png'),
        },
        RC: {
          height: '13.85vw',
          title: '人行趋势',
          unit: '次',
          comp: <OrgAccess />,
          bgi: requireImage('/src/assets/img/ioc/RC1.png'),
        },
        RB: {
          height: '13.85vw',
          title: '车行趋势',
          unit: '次',
          comp: <OrgPark />,
          bgi: requireImage('/src/assets/img/ioc/RC1.png'),
        },
        B: {
          height: '13.25vw',
          title: '实时异常记录',
          comp: <OrgErrorLog data={abnormalInfoList} />,
        },
        C: {
          comp: (
            <Statis type={orgType} incomeTotal={incomeTotal} deviceTotal={orgDeviceData.total} />
          ),
        },
      },
      0: {
        //项目
        LT: {
          height: '12.12vw',
          title: '社区概况',
          comp: <ProjectCommunity data={communityData} />,
          bgi: requireImage('/src/assets/img/ioc/LT0.png'),
        },
        LC: {
          height: '25.12vw',
          title: '异常告警',
          comp: (
            <ProjectAlarm
              onChange={changeAlarmType}
              statis={alarmStatis}
              list={alarmList}
              active={alarmType}
            />
          ),
          bgi: requireImage('/src/assets/img/ioc/LC0.png'),
        },
        LB: {
          height: '13.12vw',
          title: '设备运行状况',
          unit: '台',
          comp: <ProjectDevice data={deviceData} />,
          bgi: requireImage('/src/assets/img/ioc/LB0.png'),
        },
        RT: {
          height: '20.06vw',
          // title: '工单趋势分析',
          // comp: <ProjectOrder />,
          title: '运营收入分析',
          unit: '元',
          comp: (
            <OrgIncome
              type={orgType}
              total={deviceData.payTotal}
              pie={projIncomePie}
              line={projIncomeLine}
            />
          ),
          bgi: requireImage('/src/assets/img/ioc/RT0.png'),
        },
        RC: {
          height: '15.16vw',
          title: '能耗趋势分析',
          comp: <ProjectEnergy type={orgType} />,
          bgi: requireImage('/src/assets/img/ioc/RC0.png'),
        },
        RB: {
          height: '15.16vw',
          title: '通行分析',
          unit: '次',
          comp: <ProjectAccess />,
          bgi: requireImage('/src/assets/img/ioc/RC0.png'),
        },
        B: {
          height: '',
          title: '重点区域监控',
          comp: <FocusDevice data={focusDevice} />,
        },
        C: {
          comp: (
            <Statis
              type={orgType}
              deviceTotal={deviceData.total}
              offLine={deviceData.offLine}
              abnormal={deviceData.abnormal}
              alarm={deviceData.alarm}
              incomeTotal={deviceData.payTotal}
            />
          ),
        },
      },
    }
  }, [
    orgDeviceData,
    orgDevicePie,
    orgAlarmStatis,
    orgAlarmChart,
    changeOrgAlarmType,
    orgAlarmType,
    incomeTotal,
    incomePie,
    incomeLine,
    abnormalInfoList,
    orgType,
    communityData,
    changeAlarmType,
    alarmStatis,
    alarmList,
    alarmType,
    deviceData,
    projIncomePie,
    projIncomeLine,
    focusDevice,
  ])
  return [boxInfo[orgType]]
}
