/*
 * @Author: linqibin
 * @Date: 2021-12-29 09:52:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-12 10:06:03
 * @Description: 开门记录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { ButtonSeries, Button, Form, Query, Table, NewTitle } from '@/components'
import { DatePicker, Select } from 'antd'
import { useApi, useLocation } from '@/hooks'
import { useColumnConfig } from './const'
import dayjs from 'dayjs'
import type { OpenLogType } from '@/api/community/access/record'
//import styles from './index.less'
// import type { IRouteComponentProps } from 'umi'
import { Detail } from './detail'
import Main from '@/layouts/detail'

const OpenRecord: React.FC = () => {
  const { query } = useLocation<{ name: string }>()
  const {
    ZoneVisitor: { useVisitorOpenRecordApi },
  } = useApi('Zone')
  const { useFetchProjectOptionsApi, useFetchConstantsApi } = useApi('Common')
  const { fetchOpenLog, total, openLog, loading } = useVisitorOpenRecordApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchConstants } = useFetchConstantsApi()

  const [form] = Form.useForm()
  //const [detailForm] = Form.useForm()

  const [openModeOpt, setOpenModeOpt] = useState<OptionsType[]>([])
  // const [userTypeOpt, setUserTypeOpt] = useState<OptionsType[]>([])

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
  // const [userType, setUserType] = useState<number>()

  // 获取列表
  const fetchList = useCallback(() => {
    fetchOpenLog({
      ...page,
      ...filters,
      openType,
    })
  }, [fetchOpenLog, filters, openType, page])
  // 表格操作
  const onTableAction = useCallback((type, record: OpenLogType) => {
    if (type === 'detail') {
      setShowDetail(true)

      setRecordInfo(record)

      // detailForm.setFieldsValue({
      //   ...record,
      //   openStatus: record.openStatus === 1 ? '成功' : '失败',
      // })
    }
  }, [])

  const onOpenModeFilter = useCallback((v) => {
    setOpenType(v !== -1 ? v : undefined)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  // const onUserTypeFilter = useCallback((v) => {
  //   console.log(v)
  //   // setUserType(v !== -1 ? v : undefined)
  //   setPage((p) => ({
  //     ...p,
  //     pageNum: 1,
  //   }))
  // }, [])

  // 配置表格操作项
  const [columns] = useColumnConfig({
    openModeOpt,
    // userTypeOpt,
    onOpenModeFilter,
    // onUserTypeFilter,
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
        ...res1.map((item) => ({
          value: item.code,
          label: item.name,
        })),
      ])
      // const res2 = await fetchConstants({ constantsType: 'middle_user.user_type' })
      // setUserTypeOpt([
      //   ...res2.map((item) => ({
      //     value: item.code,
      //     label: item.name,
      //   })),
      // ])
    })()
  }, [fetchConstants])

  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
    // setRecordInfo(null)
  }, [])

  return (
    <Main title="开门记录">
      <NewTitle>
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
          {/* <Form.Item name="openType">
            <Select placeholder="选择开门方式" allowClear style={{ width: 140 }}>
              {constants.map((item) => (
                <Select.Option key={item.id} value={item.code}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item> */}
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
      </NewTitle>
      <Table
        columns={columns}
        dataSource={openLog}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        // scrollX={1300}
        loading={loading}
      />
      {/* <Modal
        title="详情"
        visible={showDetail}
        footer={null}
        width={640}
        onCancel={() => {
          setShowDetail(false)
        }}
        className={styles['access-record-modal']}
      >
        <Form
          form={detailForm}
          width="100%"
          data={formData}
          row={{ gutter: 20 }}
          col={{ span: 12 }}
          layout={{ labelCol: { span: 8 }, wrapperCol: { span: 16 } }}
        />
      </Modal> */}
      <Detail visible={showDetail} recordInfo={recordInfo} onClose={onCloseDetail} />
    </Main>
  )
}
export default OpenRecord
