/*
 * @Author: linqibin
 * @Date: 2022-07-12 15:04:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:49:43
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import Main from '@/layouts/withCard'
import Card from './card'
import {
  Button,
  ButtonSeries,
  Form,
  Modal,
  Query,
  SelectWithCache,
  Table,
  Title,
} from '@/components'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useApi, useColumn, useResize } from '@/hooks'
import { columns, formData, alarmLevelOption } from '../const'

import styles from './index.module.less'

const ErrorLog: React.FC = () => {
  const [form] = Form.useForm()
  const [detailForm] = Form.useForm()

  const [size] = useResize()

  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

  const { useErrorLogPageAPi } = useApi('BuildingErrorLog')
  const { total, errorLogPage, fetchErrorLogPage } = useErrorLogPageAPi() // 异常列表

  //详情页
  const [showDetail, setShowDetail] = useState(false)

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

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day')
  }, [])

  //列表查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    updateFilters()
  }, [projectOptions])

  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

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

  return (
    <Main content={<div className={styles.content} />}>
      <div className={styles.left}>
        <Card filters={filters} />
      </div>
      <div className={styles.right}>
        <Title nameOnly supplement={['异常日志']} version={2}>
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
                style={{ width: 200 }}
                allowClear={false}
                format="YYYY年MM月DD日"
                disabledDate={disabledDate}
              />
            </Form.Item>
            <Form.Item name="searchKey">
              <Query placeholder="搜索异常内容" style={{ width: 200 }} />
            </Form.Item>
          </Form>
          <ButtonSeries>
            <Button type="primary" onClick={handleSearch} icon="search">
              查询
            </Button>
          </ButtonSeries>
        </Title>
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
