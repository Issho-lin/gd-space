/*
 * @Author: liuyue
 * @Date: 2022-04-27 14:46:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:45:02
 * @Description: 异常日志
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.module.less'
import Main from '@/layouts/withCard'
import Card from './card'
import { Form, ButtonSeries, Button, Query, Table, SelectWithCache, Modal } from '@/components'
import { useApi, useColumn, useResize, useLocation } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { DatePicker } from 'antd'
import { columns, formData, alarmLevelOption } from './const'
import dayjs from 'dayjs'
// import { useLocation } from 'react-router-dom'
// import type { IRouteComponentProps } from 'umi'

const ErrorLog: React.FC = () => {
  const location = useLocation()
  const [size] = useResize()

  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉
  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

  const { useErrorLogPageAPi } = useApi('BuildingErrorLog')
  const { total, errorLogPage, fetchErrorLogPage } = useErrorLogPageAPi() // 异常列表

  const [form] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    return {
      ...form.getFieldsValue(),
      date: dayjs(form.getFieldValue('date'))?.format('YYYY-MM-DD'),
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

  useEffect(() => {
    updateFilters()
  }, [projectOptions])

  //列表查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day')
  }, [])

  //列表
  const fetchPageList = useCallback(() => {
    if (filters.systemProjectId) {
      fetchErrorLogPage({
        ...page,
        ...filters,
      })
    }
  }, [fetchErrorLogPage, filters, page])

  useEffect(() => {
    fetchPageList()
  }, [fetchPageList])

  //概览跳转传入项目
  useEffect(() => {
    const { systemProjectId } = location.query
    if (systemProjectId) {
      form.setFieldsValue({
        systemProjectId: parseInt(systemProjectId?.toString(), 10),
      })

      setTimeout(() => {
        updateFilters()
        setPage((p) => ({ ...p, pageNum: 1 }))
      }, 200)
    }
  }, [form, location.query])

  //详情页
  const [showDetail, setShowDetail] = useState(false)
  const [detailForm] = Form.useForm()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'detail') {
        detailForm.setFieldsValue({
          ...record,
          alarmLevel: alarmLevelOption[record.alarmLevel]?.label || '--',
          isAlarm: record.isAlarm === 1 ? '未恢复' : '已恢复',
        })
        setShowDetail(true)
        return
      }
    },
    [detailForm],
  )

  const [column] = useColumn({
    _columns: columns,
    width: size > 1800 ? 40 : 60,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  return (
    <Main card={<Card filters={filters} />}>
      <div className={styles.errorLog}>
        <div className={styles.filter}>
          <Form form={form} width="auto" layoutMode="inline">
            <Form.Item name="systemProjectId">
              <SelectWithCache
                options={projectOptions}
                width={160}
                placeholder="所有项目"
                cacheKey="errorLog-patrolRecord"
                initValue={true}
              />
            </Form.Item>
            <Form.Item name="date" initialValue={dayjs()}>
              <DatePicker
                style={{ width: 246 }}
                allowClear={false}
                format={'YYYY年MM月DD日'}
                disabledDate={disabledDate}
              />
            </Form.Item>
            <Form.Item name="searchKey">
              <Query placeholder="搜索异常内容" style={{ width: 250 }} />
            </Form.Item>
          </Form>
          <ButtonSeries>
            <Button type="primary" onClick={handleSearch} icon="search">
              查询
            </Button>
          </ButtonSeries>
        </div>

        <Table
          columns={column}
          dataSource={errorLogPage}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          rowKey={(record) => record.id}
          scrollX={1300}
        />
      </div>

      <Modal
        title="详情"
        visible={showDetail}
        footer={null}
        width={630}
        onCancel={() => {
          setShowDetail(false)
        }}
        className={styles['errLog-modal']}
      >
        <Form
          form={detailForm}
          width="100%"
          data={formData}
          row={{ gutter: 20 }}
          col={{ span: 12 }}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 18 } }}
        />
      </Modal>
    </Main>
  )
}
export default ErrorLog
