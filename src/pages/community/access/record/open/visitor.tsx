/*
 * @Author: linqibin
 * @Date: 2021-12-29 09:52:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:40:24
 * @Description: 开门记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Title, ButtonSeries, Button, Form, Query, Table } from '@/components'
import { DatePicker, Select } from 'antd'
import { useApi, useLocation } from '@/hooks'
import { useColumnConfig } from './const'
import dayjs from 'dayjs'
import type { OpenLogType } from '@/api/community/access/record'
// import type { IRouteComponentProps } from 'umi'
import { Detail } from './detail'

const OpenRecord: React.FC = () => {
  const { query } = useLocation<{ name: string }>()
  
  const { useAccessOpenRecordApi } = useApi('AccessRecord')
  const { useFetchProjectOptionsApi, useFetchConstantsApi } = useApi('Common')
  const { fetchOpenLog, total, openLog } = useAccessOpenRecordApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchConstants } = useFetchConstantsApi()

  const [form] = Form.useForm()

  const [openModeOpt, setOpenModeOpt] = useState<OptionsType[]>([])
  const [userTypeOpt, setUserTypeOpt] = useState<OptionsType[]>([])

  const [filters, setFilters] = useState(() => {
    const { name } = query
    if (name) {
      form.setFieldsValue({
        searchKey: name,
      })
    }
    return {
      searchKey: name,
      startTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
      endTime: dayjs().format('YYYY-MM-DD'),
    }
  })
  const [showDetail, setShowDetail] = useState(false)
  const [recordInfo, setRecordInfo] = useState<OpenLogType>() //详情页某个记录信息

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [openType, setOpenType] = useState<number>()

  // 获取列表
  const fetchList = useCallback(() => {
    fetchOpenLog({
      ...page,
      ...filters,
      openType,
      userType: 4,
    })
  }, [fetchOpenLog, filters, openType, page])
  // 表格操作
  const onTableAction = useCallback((type, record: OpenLogType) => {
    if (type === 'detail') {
      setShowDetail(true)
      setRecordInfo(record)
    }
  }, [])

  const onOpenModeFilter = useCallback((v: { value: any }) => {
    setOpenType(v.value !== '-1' ? v.value : undefined)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  // 配置表格操作项
  const [columns] = useColumnConfig({
    openModeOpt,
    userTypeOpt,
    onOpenModeFilter,
    onTableAction,
  })
  // 条件查询
  const handleSearch = useCallback(() => {
    const values = form.getFieldsValue()
    const { openTime } = values
    const [startTime, endTime] =
      openTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []
    setFilters({
      ...values,
      startTime,
      endTime,
      openTime: undefined,
    })
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [form])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    ;(async () => {
      const res1 = await fetchConstants({ constantsType: 'device_space.open_mode' })
      setOpenModeOpt([
        {
          value: '-1',
          label: '全部',
        },
        ...res1.map((item) => ({
          value: item.code,
          label: item.name,
        })),
      ])
      const res2 = await fetchConstants({ constantsType: 'middle_user.user_type' })
      setUserTypeOpt([
        {
          value: '-1',
          label: '全部',
        },
        ...res2.map((item) => ({
          value: item.code,
          label: item.name,
        })),
      ])
    })()
  }, [fetchConstants])

  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
  }, [])

  return (
    <div>
      <Title screenAdaptation>
        <Form form={form} layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="选择项目"
              allowClear
              style={{ width: 160 }}
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="openTime" initialValue={[dayjs().subtract(6, 'day'), dayjs()]}>
            <DatePicker.RangePicker
              style={{ width: 260 }}
              placeholder={['开门时间起始', '开门时间结束']}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="输入用户姓名、设备名称" style={{ width: 225 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search" style={{ marginRight: 0 }}>
            查询
          </Button>
        </ButtonSeries>
      </Title>
      <Table
        columns={columns}
        dataSource={openLog}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
      />
      <Detail visible={showDetail} recordInfo={recordInfo} onClose={onCloseDetail} />
    </div>
  )
}
export default OpenRecord
