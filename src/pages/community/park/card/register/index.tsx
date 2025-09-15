/*
 * @Author: linqibin
 * @Date: 2022-02-14 12:11:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 14:44:27
 * @Description: 车场月卡管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  Form,
  Query,
  FuncButton,
  Button,
  Table,
  Modal,
  ValidStatusSpan,
  NewTitle,
  Select,
} from '@/components'
import { DatePicker, message } from 'antd'
import { useColumn, useApi, useResize, useFilters } from '@/hooks'
import cx from 'classnames'
import { builldColumns, filtersOptions } from './const'
// import { history } from 'umi'
import Detail from './detail'
import Change from './change'
import Postpone from './postpone'
import dayjs from 'dayjs'
import styles from './index.module.less'
import type { CardListType } from '@/api/community/park/card'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const ParkMonthCardRegister: React.FC = () => {
  const { useFetchProjectOptionsApi, useFetchConstantsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useParkCardRegisterApi } = useApi('ParkCard')
  const {
    fetchCardList,
    cardList,
    cardTotal,
    dispatchDelayCard,
    dispatchChangeCard,
    dispatchCancelCard,
    fetchCardStatis,
    cardStatis,
    dispatchSyncCard,
    fetchCardDetail,
    dispatchSyncOneCard,
    loading,
    syncLoading,
    delayLoading,
  } = useParkCardRegisterApi()
  const { fetchConstants, constants: PayTypes } = useFetchConstantsApi()

  const navigate = useNavigate()

  const [tab, setTab] = useState<0 | 1>(0)
  const [showDetail, setShowDetail] = useState(false)
  const [showChange, setShowChange] = useState(false)
  const [showPostpone, setShowPostpone] = useState(false)
  // const [id, setId] = useState<number>()
  const [cardId, setCardId] = useState<number>()
  const [date, setDate] = useState(dayjs(new Date()))
  const [carPicList, setCarPicList] = useState<string[]>([])
  const [maxNum, setMaxNum] = useState(0)
  const [packageBase, setPackageBase] = useState(0)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [size] = useResize()

  const [filterForm] = Form.useForm()
  const [basicForm] = Form.useForm()
  const [postponeForm] = Form.useForm()
  const [changeForm] = Form.useForm()

  const [status, setStatus] = useState<number>()

  // 查询条件
  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    return values
  }, {})
  // 时间周期
  const period = useMemo(() => {
    const format = tab === 0 ? 'YYYY' : 'YYYY-MM'
    return dayjs(date).format(format)
  }, [date, tab])
  // 获取列表
  const fetchList = useCallback(() => {
    fetchCardList({
      ...page,
      type: tab,
      time: period,
      ...filters,
      status,
    })
  }, [fetchCardList, filters, page, period, status, tab])
  // 获取统计
  const fetchStatis = useCallback(() => {
    fetchCardStatis({
      type: tab,
      time: period,
      projectId: filters.projectId,
      ...filters,
    })
  }, [fetchCardStatis, filters, period, tab])
  // 延期
  const handlePostpone = useCallback(
    async (record: CardListType) => {
      await dispatchSyncOneCard({ cardId: record.cardId })
      fetchList()
      const res = await fetchCardDetail({ id: record.cardId })
      if (!res) {
        return
      }
      setMaxNum(record.maxNum)
      setPackageBase(record.packageBase)
      basicForm.setFieldsValue(res)
      postponeForm.setFieldsValue({
        ...record,
        startTime:
          record.endTime && dayjs(record.endTime).isAfter(dayjs())
            ? dayjs(record.endTime).add(1, 'day')
            : dayjs(),
      })
      setShowPostpone(true)
    },
    [basicForm, dispatchSyncOneCard, fetchCardDetail, fetchList, postponeForm],
  )
  // 变更
  const handleChange = useCallback(
    (record: CardListType) => {
      setShowChange(true)
      basicForm.setFieldsValue(record)
      changeForm.setFieldsValue(record)
    },
    [basicForm, changeForm],
  )
  const [modal, contextHolder] = Modal.useModal()
  // 注销
  const handleCancel = useCallback(
    (record: CardListType) => {
      modal.confirm({
        title: record.status === 1 ? '该月卡还在有效期内，是否要注销？' : '确定注销该月卡？',
        centered: true,
        onOk: () => {
          if (!record.cardId) {
            return
          }
          dispatchCancelCard(
            {
              cardId: record.cardId,
            },
            () => {
              if (cardList.length === 1 && page.pageNum > 1) {
                setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
              } else {
                updateFilters()
              }
            },
          )
        },
      })
    },
    [cardList.length, dispatchCancelCard, modal, page.pageNum],
  )
  // 表格操作
  const handleActions = useCallback(
    (type: string, record: CardListType) => {
      // setId(record.id)
      setCardId(record.cardId)
      if (type !== 'cancel') {
        setCarPicList([
          record.showCarPicture,
          record.showCarInsurancePicture,
          record.showPassLicensePicture,
          record.showPassLicenseBackPicture,
          record.showDrivingLicensePicture,
          record.showDrivingLicenseBackPicture,
        ])
      }
      switch (type) {
        case 'detail':
          setShowDetail(true)
          break
        case 'postpone':
          handlePostpone(record)
          break
        case 'change':
          handleChange(record)
          break
        case 'refund':
          break
        case 'cancel':
          handleCancel(record)
          break
        default:
          break
      }
    },
    [handleCancel, handleChange, handlePostpone],
  )

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ...builldColumns(size),
      {
        key: 'status',
        title: '月卡状态',
        ellipsis: true,
        width: size > 1700 ? 100 : 120,
        filters: filtersOptions,
        // fixed: 'right',
        onFilter: (v: number) => {
          setStatus(v !== -1 ? v : undefined)
          updateFilters()
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => <ValidStatusSpan status={text} />,
      },
    ],
  })

  // 配置表格操作项
  const [columns] = useColumn({
    _columns: filterColumn,
    // ellipsis: true,
    actions: ['detail', 'postpone', 'cancel'],
    onClick: handleActions,
    width: size > 1900 ? 130 : 160,
    fixed: 'right' as 'right',
    disabled: (item, record: CardListType) => {
      return record.status === 2 && item !== 'detail'
    },
  })
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 延期操作数据提交
  const handlePostponeFinish = useCallback(
    (values) => {
      if (!cardId) {
        return
      }
      dispatchDelayCard(
        {
          ...values,
          cardId,
        },
        () => {
          fetchList()
          setShowPostpone(false)
        },
      )
    },
    [dispatchDelayCard, fetchList, cardId],
  )
  // 变更操作数据提交
  const handleChangeFinish = useCallback(
    (values) => {
      if (!cardId) {
        return
      }
      dispatchChangeCard(
        {
          cardId,
          carInfo: values,
        },
        () => {
          fetchList()
          setShowChange(false)
        },
      )
    },
    [dispatchChangeCard, fetchList, cardId],
  )

  // 同步
  const handleSync = useCallback(() => {
    const projectId = filterForm.getFieldValue('projectId')
    if (!projectId) {
      message.info('请选择项目')
      return
    }
    dispatchSyncCard(
      {
        projectId,
      },
      fetchList,
    )
  }, [dispatchSyncCard, fetchList, filterForm])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchConstants({
      constantsType: 'parking_payment.pay_type',
    })
  }, [fetchConstants])

  useEffect(() => {
    fetchStatis()
  }, [fetchStatis])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'sync']}
            render={{
              add: (
                <Button
                  type="primary"
                  onClick={() => {
                    navigate(`${location.pathname}/1`)
                  }}
                  icon="add"
                >
                  新增
                </Button>
              ),
              sync: (
                <Button onClick={handleSync} icon="sync" loading={syncLoading}>
                  同步
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              style={{ width: 200 }}
              options={projectOptions}
              allowClear
              placeholder="选择项目"
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="输入车主姓名或车牌号" style={{ width: 223 }} />
          </Form.Item>
        </Form>

        <Button type="primary" onClick={handleSearch} icon="search">
          查询
        </Button>
      </NewTitle>
      <div className={styles.tool}>
        <div className={styles.select}>
          <div className={styles.tabs}>
            <a
              onClick={() => {
                setTab(0)
                updateFilters()
                setPage((p) => ({ ...p, pageNum: 1 }))
              }}
              className={cx({ [styles.active]: tab === 0 })}
            >
              年
            </a>
            <a
              onClick={() => {
                setTab(1)
                updateFilters()
                setPage((p) => ({ ...p, pageNum: 1 }))
              }}
              className={cx({ [styles.active]: tab === 1 })}
            >
              月
            </a>
          </div>
          <DatePicker
            picker={tab === 0 ? 'year' : 'month'}
            allowClear={false}
            value={date}
            onChange={(v) => {
              setDate(v as any)
              updateFilters()
              setPage((p) => ({ ...p, pageNum: 1 }))
            }}
            style={{ width: 120 }}
          />
        </div>
        <div className={styles.statis}>
          <span className={styles.item}>
            总收入:
            <span className={cx(styles.num, styles.sum)}>
              ¥{!!cardStatis?.amount ? cardStatis.amount.toLocaleString() : 0}{' '}
              <span className={styles.sub}>元</span>
            </span>
          </span>
          <span className={styles.item}>
            发卡数量:
            <span className={styles.num}>
              {!!cardStatis?.cardCt ? cardStatis.cardCt.toLocaleString() : 0}{' '}
              <span className={styles.sub}>张</span>
            </span>
          </span>
        </div>
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={cardList}
        total={cardTotal}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <Detail visible={showDetail} id={cardId} onClose={() => setShowDetail(false)} />
      <Change
        form={changeForm}
        basicForm={basicForm}
        carPicList={carPicList}
        visible={showChange}
        onCancel={() => setShowChange(false)}
        onFinish={handleChangeFinish}
      />
      <Postpone
        basicForm={basicForm}
        form={postponeForm}
        visible={showPostpone}
        payTypes={PayTypes}
        onCancel={() => setShowPostpone(false)}
        onFinish={handlePostponeFinish}
        carPicList={carPicList}
        maxNum={maxNum}
        packageBase={packageBase}
        confirmLoading={delayLoading}
      />
      {contextHolder}
    </Main>
  )
}
export default ParkMonthCardRegister
