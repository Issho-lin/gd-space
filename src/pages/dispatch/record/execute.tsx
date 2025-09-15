/*
 * @Author: linqibin
 * @Date: 2024-07-31 11:05:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-07 11:36:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResPlanRecordPage } from '@/api/dispatch/record'
import Layout from '@/layouts/detail'
import { Button } from '@components'
import { useEffect, useMemo, useState } from 'react'
import Process from './process'
import Emap from './emap'
import { useApi } from '@hooks'
import styles from './execute.module.less'
import { message } from 'antd'

type IState = ResPlanRecordPage & { projectId: number; projectName: string }

const Excute: React.FC = () => {
  const {
    DispatchRecord: { useRecordApi },
  } = useApi('Dispatch')
  const { getPlanRecordFlow, recordFlowList, operatePlan, operateLoading } = useRecordApi()

  const state = useMemo<IState>(() => {
    return history.state.usr
  }, [])

  useEffect(() => {
    if (!state.recordId) {
      return
    }
    getPlanRecordFlow({ recordId: state.recordId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.recordId])

  const [exeRecord, setExeRecord] = useState<string>()
  const onSubmit = () => {
    if (!state.recordId) {
      return
    }
    if (!exeRecord?.trim()) {
      message.info('处理信息不能为空')
      return
    }
    operatePlan(
      {
        recordId: state.recordId,
        exeRecord,
        flowCode: recordFlowList[recordFlowList.length - 1].flowCode,
      },
      () => {
        getPlanRecordFlow({ recordId: state.recordId })
        setExeRecord('')
      },
    )
  }

  const finished = useMemo(() => {
    return recordFlowList.every((item) => item.isDone === 1)
  }, [recordFlowList])

  return (
    <Layout
      title="电子地图"
      subTitle={
        <h3 style={{ marginLeft: 30 }}>
          {state.projectName}
          {state.areaName ? `__${state.areaName}` : ''}
          {state.buildingName ? `__${state.buildingName}` : ''}
          {state.floorName ? `__${state.floorName}` : ''}
        </h3>
      }
      extra={
        <Button
          type="primary"
          icon="submit"
          loading={operateLoading}
          onClick={onSubmit}
          disabled={finished}
        >
          通过
        </Button>
      }
    >
      <div className={styles.row}>
        <div className={styles.left}>
          <Emap
            projectId={state.projectId}
            areaCode={state.areaCode}
            buildId={state.buildingId}
            floorId={state.floorId}
            strDeviceId={state.deviceId}
          />
        </div>
        <div className={styles.right}>
          <Process
            data={state}
            processData={recordFlowList}
            onSubmit={onSubmit}
            exeRecord={exeRecord}
            onChangeExeRecord={setExeRecord}
          />
        </div>
      </div>
    </Layout>
  )
}
export default Excute
