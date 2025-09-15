/*
 * @Author: liuyue
 * @Date: 2022-03-02 10:03:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-20 14:10:53
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, PlateInput, Table, Title } from '@/components'
import { Select, DatePicker } from 'antd'
import { useCallback, useEffect, useState, useMemo } from 'react'
import { useApi, useColumn, useResize } from '@/hooks'
import styles from './listInfo.module.less'
import cx from 'classnames'
import dayjs from 'dayjs'
import { column } from './cosnt'
import { Detail } from './detail'

const ListInfo: React.FC<{ projectOptions: any[]; isUpdata: boolean }> = ({
  projectOptions,
  isUpdata,
}) => {
  const [size] = useResize()

  // const { useFetchParkingOptionsApi } = useApi('Common')
  // const { parkingOptions, fetchParkingOptions } = useFetchParkingOptionsApi() //车场下拉

  // const [projectId, setProjectId] = useState<number>() //项目影响车场选项

  const [tab, setTab] = useState<'year' | 'month'>('year') //日期
  const [date, setDate] = useState(dayjs(new Date()))

  const [form] = Form.useForm()
  const [filters, setFilters] = useState({ time: '' }) //筛选表带

  const { usePayListAPi, usePayStatisticsAPi, useLotPicApi } = useApi('ParkLot')
  const { fetchPayList, PayList, total, loading } = usePayListAPi() //列表获取
  const { totalAmount, totalVehicles, fetchPayStatistics } = usePayStatisticsAPi()
  const { lotPicToBase64, loading: picLoading } = useLotPicApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  // //项目选择改变
  // const onProjectChange = useCallback(
  //   (value) => {
  //     if (value) {
  //       setProjectId(value)
  //     } else {
  //       setProjectId(undefined)
  //     }
  //     form.setFieldsValue({ parkId: undefined })
  //   },
  //   [form],
  // )

  //项目改变触发车场选项获取接口
  // useEffect(() => {
  //   if (projectId) fetchParkingOptions({ projectIds: [projectId] })
  // }, [fetchParkingOptions, projectId])

  //页面显示
  // const period = useMemo(() => {
  //   const format = tab === 'year' ? 'YYYY' : 'M'
  //   const unit = tab === 'year' ? '年' : '月'
  //   return dayjs(date).format(format) + unit
  // }, [date, tab])

  //后端传参日期
  const timeAndType = useMemo(() => {
    const format = tab === 'year' ? 'YYYY' : 'YYYY-MM'
    const type = tab === 'year' ? 0 : 1
    return dayjs(date).format(format) + '?' + type
  }, [date, tab])

  //监听日期改变时 及时更新列表
  useEffect(() => {
    setFilters((fs) => ({
      ...fs,
      ...{ time: timeAndType.split('?')[0], type: timeAndType.split('?')[1] },
    }))
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [timeAndType])

  //点击查询按钮 更新列表
  const onSearch = useCallback(() => {
    const values = form.getFieldsValue()
    setFilters((fs) => ({
      ...fs,
      ...values,
      ...{ time: timeAndType.split('?')[0], type: timeAndType.split('?')[1] },
    }))
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [form, timeAndType])

  //列表list构建 查询 操作
  const fetchList = useCallback(() => {
    if (filters.time)
      fetchPayList({
        ...page,
        ...filters,
      })
  }, [fetchPayList, filters, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  //临停缴费后刷新列表
  useEffect(() => {
    if (isUpdata) fetchList()
  }, [fetchList, isUpdata])

  //列表 总金额总车辆 构建 查询 操作
  const fetchStatistics = useCallback(() => {
    if (filters.time) {
      fetchPayStatistics({
        ...filters,
      })
    }
  }, [fetchPayStatistics, filters])

  useEffect(() => {
    fetchStatistics()
  }, [fetchStatistics])

  //临停缴费后刷新列表
  useEffect(() => {
    if (isUpdata) fetchStatistics()
  }, [fetchStatistics, isUpdata])

  //详情页
  const [showDetail, setShowDetail] = useState(false)
  const [detailInfo, setDetailInfo] = useState({})

  const handleAction = useCallback(
    async (type, record) => {
      if (type === 'detail') {
        const res = await lotPicToBase64({
          inPicture: record.inPicture,
          inPicture2: record.inPicture2,
          outPicture: record.outPicture,
          outPicture2: record.outPicture2,
        })
        console.log(res)
        if (res) {
          setDetailInfo({
            ...record,
            inPicture: res.inPicture,
            inPicture2: res.inPicture2,
            outPicture: res.outPicture,
            outPicture2: res.outPicture2,
          })
        } else {
          setDetailInfo(record)
        }
        setShowDetail(true)
        return
      }
    },
    [lotPicToBase64],
  )

  const [columns] = useColumn({
    _columns: column,
    width: size > 1800 ? 60 : 70,
    actions: ['detail'],
    onClick: handleAction,
    fixed: 'right',
  })

  return (
    <div className={styles.listInfo}>
      <Title>
        <Form form={form} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              options={projectOptions}
              style={{ width: 160 }}
              placeholder="全部项目"
              // onChange={onProjectChange}
              allowClear
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          {/* <Form.Item name="parkId">
              <Select placeholder="全部停车场" style={{ width: 160 }} allowClear>
                {projectId &&
                  parkingOptions?.map((item) => (
                    <Select.Option key={item.id} value={item.id}>
                      {item.name}
                    </Select.Option>
                  ))}
              </Select>
            </Form.Item> */}
          <Form.Item name="searchKey">
            <PlateInput placeholder="车牌号" style={{ width: 184 }} />
          </Form.Item>
          <Button type="primary" onClick={onSearch} icon="search" style={{ marginRight: 0 }}>
            查询
          </Button>
        </Form>
      </Title>
      <div className={styles['card-box']}>
        <div className={styles.card}>
          <div className={styles.date}>
            <div className={styles.tabs}>
              <a onClick={() => setTab('year')} className={cx({ [styles.active]: tab === 'year' })}>
                年
              </a>
              <a
                onClick={() => setTab('month')}
                className={cx({ [styles.active]: tab === 'month' })}
              >
                月
              </a>
            </div>
            <DatePicker
              picker={tab}
              style={{ width: 110 }}
              onChange={(values) => {
                setDate(dayjs(values))
              }}
              defaultValue={dayjs(new Date())}
              allowClear={false}
            />
          </div>
          <div className={styles.statistical}>
            {/* <span>{period}临停总收入:</span> */}
            <span>总收入：</span>
            <span className={cx(styles.bigFont, styles.total)}>
              ¥{totalAmount || 0}
              <i className={styles.unit}> 元</i>
            </span>
            <span style={{ marginLeft: '16px' }}>缴费车辆：</span>
            <span className={styles.bigFont}>
              {totalVehicles || 0}
              <i className={styles.unit}>辆</i>
            </span>
          </div>
        </div>
      </div>
      <Table
        columns={columns}
        dataSource={PayList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(record) => record.id}
        scrollX={'1300'}
        loading={loading || picLoading}
      />

      <Detail
        visible={showDetail}
        recordInfo={detailInfo}
        onClose={() => {
          setShowDetail(false)
        }}
        title="临停缴费详情"
      />
    </div>
  )
}
export default ListInfo
