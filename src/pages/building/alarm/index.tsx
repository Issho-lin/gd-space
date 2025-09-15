/*
 * @Author: liuyue
 * @Date:  2023-02-13 16:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:28:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table, Button, Modal, Form } from '@/components'
import { detailData, noAlarmData, _columns } from './const'
import { useColumn, useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Switch } from 'antd'
// import type { IRouteComponentProps } from 'umi'
import FilterForm from './filter'
import dayjs from 'dayjs'
import { useParams } from 'react-router-dom'
import Main from '@/layouts/main'
import { SUB_TO_CATEGORY_MAP } from '../const'

const AlarmRecord: React.FC = () => {
  const params = useParams<{ subCategoryId: string }>()

  const subCategoryId = useMemo(() => {
    return params?.subCategoryId
  }, [params?.subCategoryId])

  const categoryId = useMemo(() => {
    return SUB_TO_CATEGORY_MAP.get(subCategoryId as string)
  }, [subCategoryId])

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    Alarm: { useAlarmApi },
  } = useApi('Buildings')
  const { total, alarmList, fetchAlarmList, dispatchRemoveAlarm, loading } = useAlarmApi()

  //列表
  const [id, setId] = useState<number>()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    if (!params.subCategoryId) {
      return
    }
    fetchAlarmList({
      ...page,
      ...filters,
      categoryId,
      subCategoryId,
      projectIds: filters.projectIds ? [filters.projectIds] : undefined,
    })
  }, [categoryId, fetchAlarmList, filters, page, params.subCategoryId, subCategoryId])

  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const [noAlarmVisible, setNoAlarmVisible] = useState(false)
  const [noAlarmForm] = Form.useForm()

  const [alarmStatus, setAlarmStatus] = useState(1)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const handleAction = useCallback(
    (type: string, record: (typeof alarmList)[0]) => {
      if (type === 'closeAlarm') {
        noAlarmForm.setFieldsValue(record)
        setNoAlarmVisible(true)
        setAlarmStatus(record.status || 1)
        setId(record.id)
        return
      }
      if (type === 'detail') {
        form.setFieldsValue({
          ...record,
          alarmTime: record.alarmTime
            ? dayjs(record.alarmTime).format('YYYY-MM-DD HH:mm:ss')
            : '--',
          removeAlarmTime: record.removeAlarmTime
            ? dayjs(record.removeAlarmTime).format('YYYY-MM-DD HH:mm:ss')
            : '--',
        })
        setDetailVisible(true)
        return
      }
    },
    [form, noAlarmForm],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'closeAlarm'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    disabled: (type, record: (typeof alarmList)[0]) => {
      return type === 'closeAlarm' && record.status === 2
    },
  })

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  const onNoAlarmCancel = useCallback(() => {
    setNoAlarmVisible(false)
  }, [])

  const onShowChange = useCallback(
    (checked) => {
      if (!id) {
        return
      }
      dispatchRemoveAlarm.run(
        {
          id,
        },
        () => {
          setAlarmStatus(checked ? 2 : 1)
          setPage((p) => ({ ...p }))
          setNoAlarmVisible(false)
        },
      )
    },
    [dispatchRemoveAlarm, id, setPage],
  )
  return (
    <Main>
      <NewTitle>
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={alarmList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal>

      <Modal
        open={noAlarmVisible}
        title="消警"
        width={460}
        onCancel={onNoAlarmCancel}
        footer={[
          <Button key="back" onClick={onNoAlarmCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={noAlarmForm}
          data={noAlarmData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        >
          <Form.Item name="status" label="是否消警">
            <Switch
              className="action-switch"
              checkedChildren="开"
              unCheckedChildren="关"
              checked={alarmStatus === 2}
              onChange={(checked) => onShowChange(checked)}
            />
            &nbsp;&nbsp; <span>{alarmStatus === 1 ? '未消警' : '已消警'}</span>
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default AlarmRecord
