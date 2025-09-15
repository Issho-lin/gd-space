/*
 * @Author: liuyue
 * @Date:2024-11-15 09:25:66Table
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 09:18:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, VirtualTable, Table as AntdTable } from '@/components'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { DatePicker, Row, Space } from 'antd'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import { baseColumns, WeekDays } from './const'
import AddModel from './add'
import styles from './table.module.less'

type StatusSourceItem = {
  status: number
  idx: number
  start?: string
  end?: string
  user?: string
  topic?: string
}

const Table: React.FC<{ dateType: string; projectId?: number }> = ({ dateType, projectId }) => {
  const {
    ZoneSubscribe: { useZoneSubscribeApi },
    ZoneMeetingRoom: { useMeetingRoomTypeList },
  } = useApi('Zone')
  const {
    getZoneSubscribeData,
    data,
    loading,
    reservationRoom,
    reservationLoading,
    getRoomTimeStatus,
    roomTimeStatus,
  } = useZoneSubscribeApi()

  const { roomTypeList } = useMeetingRoomTypeList()

  const [roomTypeId, setRoomTypeId] = useState<any>()

  useEffect(() => {
    setRoomTypeId(roomTypeList?.[0]?.value)
  }, [roomTypeList])

  useEffect(() => {
    if (!projectId || !roomTypeId) {
      return
    }
    getZoneSubscribeData({
      dateType,
      projectId,
      roomTypeId,
    })
  }, [dateType, getZoneSubscribeData, projectId, roomTypeId])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [roomInfo, setRoomInfo] = useState()

  const [appointmentDate, setAppointmentDate] = useState<string>(dayjs().format('YYYY-MM-DD'))

  useEffect(() => {
    if (`${dateType}` === '1') {
      setAppointmentDate(dayjs().format('YYYY-MM-DD'))
    } else if (`${dateType}` === '2') {
      setAppointmentDate(dayjs().add(7, 'day').format('YYYY-MM-DD'))
    }
  }, [dateType])

  const onAdd = useCallback(
    (record) => {
      setShowAdd(true)
      addForm.resetFields()

      console.log(record, 'record')
      setRoomInfo(record)
    },
    [addForm],
  )

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      reservationRoom({ ...values }, () => {
        onCancel()
        if (!projectId || !roomTypeId) {
          return
        }
        getZoneSubscribeData({
          dateType,
          projectId,
          roomTypeId,
        })
        getRoomTimeStatus({
          projectId,
          roomTypeId,
          appointmentDate,
        })
      })
    },
    [
      appointmentDate,
      dateType,
      getRoomTimeStatus,
      getZoneSubscribeData,
      onCancel,
      projectId,
      reservationRoom,
      roomTypeId,
    ],
  )

  const timeColumns = useMemo(() => {
    const renderConfig = (key) => {
      return {
        render: (_v: any, record: any) => {
          const available = record?.availableReservations?.filter(
            (item) => item.appointmentDate === key,
          )?.[0]?.available

          return (
            <a
              style={{
                color: !!available ? '#2F73E6' : '#ccc',
                cursor: !!available ? 'point' : 'not-allowed',
              }}
              onClick={() => !!available && onAdd({ ...record, appointmentDate: key })}
            >
              预定
            </a>
          )
        },
      }
    }
    let startDate = dayjs()
    if (dateType === '2') {
      //最近8-14天
      startDate = startDate.add(7, 'day')
    }

    return new Array(7).fill(0).map((_item, index) => {
      const curDate = startDate.add(index, 'day')
      const key = curDate.format('YYYY-MM-DD')
      const title = curDate.format('MM-DD')
      const dayOfWeek = curDate.day() // 获取星期几
      return {
        key,
        dataIndex: key,
        // width: 120,
        title: (
          <Space direction="vertical" align="center">
            <span>{WeekDays[dayOfWeek]}</span>
            <span>{title}</span>
          </Space>
        ),
        ...renderConfig(key),
      }
    })
  }, [dateType, onAdd])

  const columns = useMemo(() => {
    return [...baseColumns, ...timeColumns]
  }, [timeColumns])

  // const [innerHeight, getInnerHeight] = useReducer(() => {
  //   return window.innerHeight
  // }, window.innerHeight)

  // useEffect(() => {
  //   window.addEventListener('resize', getInnerHeight)
  //   return () => {
  //     window.removeEventListener('resize', getInnerHeight)
  //   }
  // }, [])

  useEffect(() => {
    if (!projectId) {
      return
    }
    getRoomTimeStatus({ projectId, roomTypeId, appointmentDate })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appointmentDate, projectId, roomTypeId])

  const timeRanges = useMemo(() => {
    if (!roomTimeStatus?.timePeriod) {
      return []
    }
    // 解析开始和结束时间
    const [start, end] = roomTimeStatus.timePeriod.split('~')
    const date = dayjs(appointmentDate).format('YYYY-MM-DD') // 确保日期格式正确
    const _start = dayjs(`${date} ${start}`, 'YYYY-MM-DD HH:mm')
    const _end = dayjs(`${date} ${end}`, 'YYYY-MM-DD HH:mm')
    console.log(_start, _end)
    const ranges: string[] = []
    for (let i = _start; i.isBefore(_end) || i.isSame(_end); i = i.add(30, 'minute')) {
      ranges.push(i.format('HH:mm'))
    }
    console.log(ranges)

    return ranges
  }, [appointmentDate, roomTimeStatus?.timePeriod])

  const statusTableColumns = useMemo(() => {
    return [
      {
        key: 'roomName',
        title: '会议室列表',
        width: 140,
      },
      ...timeRanges.map((item, index: number) => ({
        key: item,
        title: item,
        colSpan: index % 2 === 0 ? 2 : 0,
        render: (v: StatusSourceItem) => {
          const { status, idx } = v
          const title = `
创建人：${v.user}
会议名称：${v.topic}
召开时间：${v.start} 到 ${v.end}
          `
          if (status === -1) {
            return (
              <div
                style={{ width: '100%', height: 10, backgroundColor: '#dddddd' }}
                className={styles['range_' + idx]}
                title="当前时段不可用"
              />
            )
          } else if (status === 0) {
            return (
              <div
                style={{ width: '100%', height: 10, backgroundColor: 'transparent' }}
                className={styles['range_' + idx]}
              />
            )
          } else if (status === 1) {
            return (
              <div
                style={{ width: '100%', height: 10, backgroundColor: '#c6f29e' }}
                className={styles['range_' + idx]}
                title={title}
              >
                {idx === 0 && <Icon name="collect-fill" color="#2fb500" />}
              </div>
            )
          } else if (status === 2) {
            return (
              <div
                style={{ width: '100%', height: 10, backgroundColor: '#faea93' }}
                className={styles['range_' + idx]}
                title={title}
              >
                {idx === 0 && <Icon name="collect-fill" color="#fe9600" />}
              </div>
            )
          } else if (status === 3) {
            return (
              <div
                style={{ width: '100%', height: 10, backgroundColor: '#93d9fa' }}
                className={styles['range_' + idx]}
                title={title}
              >
                {idx === 0 && <Icon name="collect-fill" color="#0091d5" />}
              </div>
            )
          }
        },
      })),
    ]
  }, [timeRanges])

  const dataSource = useMemo(() => {
    const date = dayjs(appointmentDate).format('YYYY-MM-DD')
    return (
      roomTimeStatus?.roomTimes.map((item) => {
        const source = {
          id: item.id,
          roomName: item.roomName,
        }
        const [start, end] = item.roomTimePeriod.split('~')

        const timeMap = new Map<string, StatusSourceItem>()

        item.appointment?.forEach((o) => {
          const [s, e] = o.appointmentTime.split('~').map((t) => `${date} ${t}`)
          const _start = dayjs(s, 'YYYY-MM-DD HH:mm')
          const _end = dayjs(e, 'YYYY-MM-DD HH:mm')
          let status = 0 // 可用，没有会议安排
          const currentTime = dayjs(roomTimeStatus.systemTime)
          // 当前时间小于开始时间，1：有会议安排，未开始
          // 当前时间大于开始时间，小于结束时间，2：会议正在进行
          // 当前时间大于结束时间，3：已完成的会议
          console.log(currentTime)
          if (currentTime.isBefore(_start)) {
            status = 1
          } else if (currentTime.isAfter(_start) && currentTime.isBefore(_end)) {
            status = 2
          } else if (currentTime.isAfter(_end)) {
            status = 3
          }
          for (let i = _start; i.isBefore(_end) || i.isSame(_end); i = i.add(30, 'minute')) {
            // timeSet.add()
            const d = i.format('HH:mm')
            // 0：开始，1：中间，2：结束
            timeMap.set(d, {
              status,
              idx: i === _start ? 0 : i.isSame(_end) ? 2 : 1,
              start: s,
              end: e,
              user: o.appointmentUser,
              topic: o.meetingRoomTopic,
            })
          }
        })

        timeRanges.forEach((time, idx) => {
          if (time < start || time > end) {
            // 不可用时段
            const s = dayjs(dayjs(`${date} ${end}`, 'YYYY-MM-DD HH:mm').add(30, 'minute')).format(
              'HH:mm',
            )
            const e = dayjs(
              dayjs(`${date} ${start}`, 'YYYY-MM-DD HH:mm').subtract(30, 'minute'),
            ).format('HH:mm')
            source[time] = {
              status: -1,
              idx:
                idx === 0 || time === s ? 0 : idx === timeRanges.length - 1 || time === e ? 2 : 1,
            }
          } else if (!timeMap.has(time)) {
            // 可预定
            source[time] = { status: 0, idx: 1 }
          } else {
            // 已预定
            source[time] = timeMap.get(time)
          }
        })
        console.log(source)
        return source
      }) ?? []
    )
  }, [appointmentDate, roomTimeStatus?.roomTimes, roomTimeStatus?.systemTime, timeRanges])

  return (
    <>
      <Row align="middle" style={{ marginBottom: 16 }}>
        {roomTypeList?.map((item) => {
          return (
            <div
              key={item.value}
              className={
                roomTypeId === item.value ? styles.roomType_selected : styles.roomType_nomal
              }
              onClick={() => {
                setRoomTypeId(item.value)
              }}
            >
              {item.label}

              <span
                className={styles.icon}
                style={{ display: roomTypeId === item.value ? 'block' : 'none' }}
              >
                <Icon name="confirm" color="#fff" size={12} />
              </span>
            </div>
          )
        })}
      </Row>
      <VirtualTable
        key={dateType}
        rowKey="meetingRoomId"
        columns={columns}
        dataSource={data}
        pagination={false}
        scroll={{ y: 200 }}
        bordered
        rowHeight={80}
        loading={loading}
      />
      {!!roomTimeStatus?.roomTimes?.length && (
        <>
          <Row justify="center">
            <DatePicker
              value={dayjs(appointmentDate)}
              onChange={(_, str) => setAppointmentDate(str)}
              className={styles.datepicker}
              bordered={false}
              suffixIcon={<Icon name="dropdown" color="#1b81ed" />}
              allowClear={false}
              inputReadOnly
            />
          </Row>
          <div className={styles.legends}>
            <div className={styles.status}>不可用的时段</div>
            <div className={styles.status_0}>没有会议安排的时段</div>
            <div className={styles.status_3}>已完成的会议</div>
            <div className={styles.status_2}>会议正在进行</div>
            <div className={styles.status_1}>有会议安排的时段</div>
          </div>
          <AntdTable
            rowKey="id"
            className="time-status-table"
            columns={statusTableColumns}
            dataSource={dataSource}
            bordered
            pagination={false}
            size="small"
          />
        </>
      )}
      <AddModel
        projectId={projectId}
        onFinish={onFinish}
        form={addForm}
        onOk={() => {
          addForm.submit()
        }}
        onCancel={onCancel}
        showModal={showAdd}
        roomInfo={roomInfo}
        confirmLoading={reservationLoading}
      />
    </>
  )
}

export default Table
