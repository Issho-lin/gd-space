/*
 * @Author: liuyue
 * @Date: 2022-04-15 17:03:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:03:45
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, TdWithCopy, Table, FuncButton, Button, Loading } from '@/components'
import { detailInfo, detailColumns, weekOption } from './const'
import styles from './taskDetail.module.less'
import { Col, Row } from 'antd'
import { useApi, useResize } from '@/hooks'
import cx from 'classnames'
import { useEffect, useCallback, useMemo, useState } from 'react'
import AddForm from './addForm'

export const TaskDetail: React.FC<{
  visibility: boolean
  onClose: () => void
  taskId: any
  projectOptions: any[]
  updataList: () => void
}> = ({ visibility, onClose, taskId, projectOptions, updataList }) => {
  const [size] = useResize()

  const { useTaskDetailAPi } = useApi('SecurityTask')

  const { taskDetailInfo, deviceList, cycleInfo, executorList, fetchTaskDetailInfo, loading } =
    useTaskDetailAPi() //设备详情列表数据
  // const { dispatchDeleteDevice } = useDeleteDeviceApi()

  const [isEdit, setIsEdit] = useState(false)
  const [showModel, setShowModel] = useState(false)

  useEffect(() => {
    if (taskId) {
      fetchTaskDetailInfo({ id: taskId })
    }
  }, [fetchTaskDetailInfo, taskId])

  //删除设备
  // const handleAction = useCallback(
  //   (type, record) => {
  //     if (type === 'delete') {
  //       if (deviceList.length === 1) {
  //         message.info('请保留至少一个设备')
  //         return
  //       }
  //       dispatchDeleteDevice(record.id, () => {
  //         fetchTaskDetailInfo({ id: taskId })
  //       })
  //     }
  //   },
  //   [deviceList.length, dispatchDeleteDevice, fetchTaskDetailInfo, taskId],
  // )

  // const [columns] = useColumn({
  //   _columns: detailColumns,
  //   width: 65,
  //   actions: ['delete'],
  //   onClick: handleAction,
  //   fixed: 'right',
  // })

  //巡更周期展示
  const cycleData = useMemo(() => {
    const { startTime, endTime, cycleDay, cycleType } = cycleInfo
    let timeOrange = '--'
    if (startTime && endTime) {
      timeOrange = startTime + '-' + endTime
    }

    let cycleDayAry = cycleDay ? cycleDay.split(',') : []
    //周
    if (cycleType === 1) {
      cycleDayAry = cycleDayAry.map((item: number) => {
        return weekOption[item]
      })
    }
    //月
    if (cycleType === 2) {
      cycleDayAry = cycleDayAry.map((item: number) => {
        return item + '日'
      })
    }

    if (cycleType === 0) {
      return '每天  ' + timeOrange
    } else {
      return cycleDayAry.join(',') + ' ' + timeOrange
    }
  }, [cycleInfo])

  //编辑
  const onEdit = useCallback(() => {
    setIsEdit(true)
    setShowModel(true)
  }, [])

  const onCloseTask = useCallback(() => {
    if (isEdit) {
      setIsEdit(false)
      setShowModel(false)
    } else {
      onClose()
    }
  }, [isEdit, onClose])

  //更新数据
  const updataDetail = useCallback(() => {
    fetchTaskDetailInfo({ id: taskId })
  }, [fetchTaskDetailInfo, taskId])

  return (
    <Drawer
      open={visibility}
      width={930}
      onClose={onCloseTask}
      forceRender
      title="巡更任务详情"
      maskClosable={!isEdit}
    >
      <div className={isEdit ? styles.isEdit : ''}>
        <div className={styles['task-detail']}>
          <div className={styles.title} style={{ marginTop: '6px' }}>
            巡更任务
            <FuncButton
              code={['edit']}
              render={{
                edit: (
                  <Button type="primary" onClick={() => onEdit?.()} icon="edit">
                    编辑
                  </Button>
                ),
              }}
            />
          </div>
          <div className={styles.content}>
            <div className={styles.info}>
              <Row gutter={[16, 14]}>
                {detailInfo?.map((o: any) => (
                  <Col className="gutter-row" span={12} key={o.value}>
                    <span className={styles.label}>{o.label}：</span>
                    <div className={cx(styles.value, size < 1950 ? styles.ellipsis : '')}>
                      <TdWithCopy>
                        {o.map
                          ? o.map[taskDetailInfo[o.value]]
                          : taskDetailInfo[o.value] +
                            (o.subValue ? ' - ' + taskDetailInfo[o.subValue] : '')}
                      </TdWithCopy>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </div>

          <div className={styles.title}>巡更设备</div>
          <Table
            columns={detailColumns}
            dataSource={deviceList}
            rowKey={(record) => record.id}
            pagination={false}
            order
          />

          <div className={styles.title}>{taskDetailInfo.type === 1 ? '视频' : '图片'}巡更设置</div>

          <div className={styles.cycleInfo}>
            <div className={styles.label}>巡更时间：</div>
            <div className={styles.value}>{cycleData}</div>
          </div>

          <div className={styles.cycleInfo}>
            <div className={styles.label}>
              {taskDetailInfo.type === 1 ? '视频截取时段：' : '抓图时段：'}
            </div>
            <div className={styles.value}>
              {cycleInfo?.timeList?.map((item: any, idx: number) => {
                return (
                  // eslint-disable-next-line react/no-array-index-key
                  <span style={{ marginRight: '8px' }} key={idx}>
                    {item.startTime + '-' + item.endTime}
                  </span>
                )
              })}
            </div>
          </div>

          <div className={styles.cycleInfo}>
            <div className={styles.label}>
              {taskDetailInfo.type === 1 ? '视频截取长度：' : '图片查看时长：'}
            </div>
            <div className={styles.value}>{cycleInfo.checkTime + '秒' || '--'}</div>
          </div>

          <div className={styles.title}>执行人员</div>
          <div className={styles.executivePepole}>
            {executorList?.map((item: any) => {
              return (
                <div key={item.userId} className={styles.executive_item}>
                  {item.userName}
                </div>
              )
            })}
          </div>
        </div>
        <div className={styles['task-edit']}>
          <AddForm
            visibility={showModel}
            onCancel={onCloseTask}
            projectOptions={projectOptions}
            taskType={taskDetailInfo.type === 0 ? 'picture' : 'video'}
            updataList={updataList}
            isEdit={isEdit}
            defaultData={taskDetailInfo}
            updataDetail={updataDetail}
          />
        </div>
      </div>
      <Loading show={loading}/>
    </Drawer>
  )
}
