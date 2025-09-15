/*
 * @Author: linqibin
 * @Date: 2023-05-19 18:09:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 10:03:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, VirtualTable } from '@/components'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { DatePicker, message, Radio, Row, Space } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import { WeekDays, baseColumns } from './const'
import SearchForm from './search'
import type { ValueType } from './add'
import AddPerson from './add'
import EditClasses from './edit'
import styles from './index.module.less'
import type { ReqAddSchedulingPerson } from '@/api/facility/scheduling'
import { withImport } from '@/hoc'
import Main from '@/layouts/main'

const Import = withImport(<Button type="primary">导入</Button>)

const Scheduling: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    Scheduling: { useSchedulingApi },
  } = useApi('Facility')
  const {
    fetchSchedulingPages,
    schedulingPages,
    loading,
    addSchedulingPerson,
    exportScheduling,
    editScheduling,
    downloadSchedulingTemplate,
  } = useSchedulingApi()

  const [searchForm] = Form.useForm()
  //   查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  // 时间类型
  const [timeType, setTimeType] = useState<'week' | 'month'>('week')
  const [startDay, setStartDay] = useState<string>()
  const [endDay, setEndDay] = useState<string>()

  useEffect(() => {
    if (!filters.projectId || !timeType || !startDay || !endDay) {
      return
    }
    fetchSchedulingPages({
      ...filters,
      // timeType,
      startDay,
      endDay,
    })
  }, [endDay, fetchSchedulingPages, filters, startDay, timeType])

  // 添加人员标记
  const [showAddPerson, setShowAddPerson] = useState(false)
  // 添加人员
  const onAdd = () => {
    setShowAddPerson(true)
  }
  // 设置班次标记
  const [showEditClasses, setShowEditClasses] = useState(false)
  // 设置班次表单对象
  const [editForm] = Form.useForm()
  const [curRecord, setCurRecord] = useState<(typeof schedulingPages)[0]>()
  // 设置班次
  const onEdit = useCallback(
    (
      key: string,
      record: (typeof schedulingPages)[0],
      cur?: (typeof schedulingPages)[0]['schedulingManageVOList'][0],
    ) => {
      if (dayjs(key).isBefore(dayjs(), 'date')) {
        message.info('不能设置过去的时间')
        return
      }
      console.log(key, record)
      setCurRecord(record)
      setShowEditClasses(true)
      editForm.setFieldsValue({
        employeeName: record.employeeName,
        schedulingTime: key,
        schedulingClassesManageId: cur?.schedulingClassesManageId,
      })
    },
    [editForm],
  )

  // 导入导出功能按钮
  const onExport = () => {
    exportScheduling.run({
      ...filters,
      timeType,
      startDay,
      endDay,
    })
  }
  const [date, setDate] = useState<Dayjs | null>(dayjs())

  const timeColumns = useMemo(() => {
    const renderConfig = (key: string) => {
      return {
        render: (_v: any, record: (typeof schedulingPages)[0]) => {
          const cur = record.schedulingManageVOList?.find((item) => item.schedulingTime === key)
          return cur ? (
            <>
              <div>{cur.classesName}</div>
              <div>{cur.classesTimeSlot}</div>
            </>
          ) : (
            <a>设置班次</a>
          )
        },
        onCell: (record: (typeof schedulingPages)[0]) => {
          const cur = record.schedulingManageVOList?.find((item) => item.schedulingTime === key)
          return {
            className: styles.cell,
            style: {
              background: cur?.classesColour || 'unset',
              color: cur?.classesFontColor || 'unset',
              lineHeight: `${(80 - 32) / (cur ? 2 : 1)}px`,
            },
            onClick: () => onEdit(key, record, cur),
          }
        },
      }
    }

    if (timeType === 'week') {
      const startDate = dayjs(date).subtract((dayjs(date).day() || 7) - 1, 'day')
      setStartDay(startDate.format('YYYY-MM-DD'))
      setEndDay(startDate.add(6, 'day').format('YYYY-MM-DD'))
      return new Array(7).fill(0).map((_item, index) => {
        const curDate = startDate.add(index, 'day')
        const key = curDate.format('YYYY-MM-DD')
        const title = curDate.format('MM-DD')
        return {
          key,
          dataIndex: key,
          // width: 120,
          title: (
            <Space direction="vertical" align="center">
              <span>{WeekDays[index]}</span>
              <span>{title}</span>
            </Space>
          ),
          ...renderConfig(key),
        }
      })
    }
    setStartDay(dayjs(date).startOf('month').format('YYYY-MM-DD'))
    setEndDay(dayjs(date).endOf('month').format('YYYY-MM-DD'))
    return new Array(dayjs(date).daysInMonth()).fill(0).map((_item, index) => {
      const curDate = dayjs(date).startOf('month').add(index, 'day')
      const title = curDate.format('MM月DD号')
      const key = curDate.format('YYYY-MM-DD')
      return {
        key,
        dataIndex: key,
        title,
        width: 120,
        ...renderConfig(key),
      }
    })
  }, [date, onEdit, timeType])

  const columns = useMemo(() => {
    return [...baseColumns, ...timeColumns]
  }, [timeColumns])

  const onAddConfirm = (values: ValueType[]) => {
    console.log(values)
    const { projectId } = filters
    if (!projectId) {
      return
    }
    const projectName = projectOptions.find((item) => item.value === projectId)?.label
    const params = values.map((item) => ({
      ...item,
      projectId,
      projectName,
    }))
    console.log(params)

    addSchedulingPerson.run(params as ReqAddSchedulingPerson[], () => {
      setShowAddPerson(false)
      updateFilters()
    })
  }

  const onEditConfirm = (values: any) => {
    const { projectId } = filters
    if (!projectId || !curRecord) {
      return
    }
    const projectName = projectOptions.find((item) => item.value === projectId)?.label
    const params = {
      ...values,
      projectId,
      projectName,
      employeeId: curRecord.employeeId,
      employeeCode: curRecord.employeeCode,
      timeType,
    }
    editScheduling.run(params, () => {
      setShowEditClasses(false)
      updateFilters()
    })
  }

  const {
    Classes: { useClassesList },
  } = useApi('Facility')

  const { fetchClassesList, classesList } = useClassesList()

  useEffect(() => {
    if (!filters.projectId) {
      return
    }
    fetchClassesList({
      projectId: filters.projectId,
    })
  }, [fetchClassesList, filters.projectId])

  // 下载模板
  const onDownloadTemplate = () => {
    if (!filters.projectId) {
      return
    }
    downloadSchedulingTemplate({
      projectId: filters.projectId,
      type: timeType,
    })
  }

  const [innerHeight, getInnerHeight] = useReducer(() => {
    return window.innerHeight
  }, window.innerHeight)

  useEffect(() => {
    window.addEventListener('resize', getInnerHeight)
    return () => {
      window.removeEventListener('resize', getInnerHeight)
    }
  }, [])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={3}
            code={['add', 'import', 'export']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  添加人员
                </Button>
              ),
              import: (
                <Import
                  module={`scheduling.${timeType}`}
                  icon="import"
                  params={{ projectId: filters.projectId }}
                  onSuccess={updateFilters}
                  onDownload={onDownloadTemplate}
                />
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportScheduling.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={updateFilters} projectList={projectOptions} />
      </NewTitle>
      <div className={styles.card}>
        {classesList.map((item) => (
          <span key={item.value} className={styles['card-item']}>
            <span className={styles.color} style={{ background: item.extra?.classesColour }} />
            <span className={styles.text}>
              {item.label}：{item.extra?.classesTimeSlot}
            </span>
          </span>
        ))}
      </div>
      <Row align="middle" style={{ marginBottom: 16 }}>
        <Radio.Group onChange={(e) => setTimeType(e.target.value)} value={timeType}>
          <Radio value="week">按周</Radio>
          <Radio value="month">按月</Radio>
        </Radio.Group>
        <DatePicker picker={timeType} onChange={setDate} value={date} allowClear={false} />
      </Row>
      <VirtualTable
        key={timeType}
        rowKey="employeeId"
        columns={columns}
        dataSource={schedulingPages}
        pagination={false}
        scroll={{ y: innerHeight - 500 }}
        bordered
        rowHeight={80}
        loading={loading}
      />
      <AddPerson
        visible={showAddPerson}
        onCancel={() => setShowAddPerson(false)}
        onConfirm={onAddConfirm}
        projectId={filters.projectId}
        confirmLoading={addSchedulingPerson.loading}
      />
      <EditClasses
        form={editForm}
        visible={showEditClasses}
        onCancel={() => setShowEditClasses(false)}
        onFinish={onEditConfirm}
        classesList={classesList}
        confirmLoading={editScheduling.loading}
      />
    </Main>
  )
}
export default Scheduling
