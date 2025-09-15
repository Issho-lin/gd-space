/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:43:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 14:59:17
 * @Description: 集成系统-信息发布-发布计划
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Input } from 'antd'
import { Button, ButtonSeries, Form, FuncButton, NewTitle, Select, Table } from '@/components'
import { PROGRAM_PERIOD_MAP, useColumns } from './const'
import { useApi, useTable } from '@/hooks'
import './index.less'
import { useCallback, useEffect, useState } from 'react'
import AddModel from './addModel'
import { isJSON } from '@/utils/tool'
import dayjs from 'dayjs'
import Detail from './detail'
import { WEEK_DAY_MAP } from '@/pages/operate/scene/create/const'
import Main from '@/layouts/main'

const ReleasePlan: React.FC = () => {
  //项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //媒体名称
  const {
    Release: { useMediaInfoApi },
  } = useApi('Integration')
  const { fetchMediaList, mediaOptions } = useMediaInfoApi()

  useEffect(() => {
    fetchMediaList({
      pageNum: 1,
      pageSize: 100,
    })
  }, [fetchMediaList])

  //发布计划
  const {
    Release: { usePublishPlanApi },
  } = useApi('Integration')
  const {
    total,
    loading,
    publishPlanList,
    fetchPublishPlanList,
    dispatchAddPublishPlan,
    dispatchModifyPublishPlan,
    dispatchEnablePublishPlan,
    ctrlLoading,
    dispatchDelPublishPlan,
  } = usePublishPlanApi()

  const [addForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)

  //编辑
  const [edit, setEdit] = useState(false)
  const [planId, setPlanId] = useState()

  //列表
  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    fetchPublishPlanList({ pageNum, pageSize, ...filters })
  }, [fetchPublishPlanList, filters, pageNum, pageSize])

  //详情
  const [form] = Form.useForm()
  const [detailVisible, setDetailVisible] = useState(false)
  const [projectId, setProjectId] = useState<number>()
  const [deviceIds, setDeviceIds] = useState<string[]>([])
  const [programId, setProgramId] = useState<number>()
  const [programName, setProgramName] = useState<string>()

  //操作
  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        // const obj = {}
        // obj['startTimeVal_' + record.planType] = record.startTimeVal
        // obj['startTimeType_' + record.planType] = record.startTimeType
        // obj['endTimeVal_' + record.planType] = record.endTimeVal
        // obj['endTimeType_' + record.planType] = record.endTimeType
        setShowModal(true)
        setEdit(true)
        setPlanId(record.id)

        // let buildingIdAry = record.buildingId?.split(',')
        // buildingIdAry = buildingIdAry?.map(Number)
        let strategyContent: any[] = [{}]
        if (isJSON(record.strategyContent)) {
          strategyContent = JSON.parse(record.strategyContent)
        }
        let devicePaths = []
        if (isJSON(record.devicePaths)) {
          devicePaths = JSON.parse(record.devicePaths)
        }
        const formatStrategyContent = strategyContent?.map((item: any) => ({
          chooseData1: item.dateChoose === 'week' ? item.chooseData : [],
          chooseData2:
            item.dateChoose === 'custom'
              ? item.chooseData?.map((c: string) => dayjs(c, 'YYYY-MM-DD'))
              : [],
          params: item.param?.map((p: any) => ({
            param: [dayjs(p.start, 'HH:mm:ss'), dayjs(p.end, 'HH:mm:ss')],
          })),
        }))

        console.log(formatStrategyContent)

        addForm.setFieldsValue({
          ...record,
          dateChoose: strategyContent?.[0]?.dateChoose ?? 'day',
          strategyContent: formatStrategyContent,
          deviceId: devicePaths
            ?.filter((item: string) => item.startsWith('device-'))
            ?.map((item: string) => item.replace('device-', '')),
          device: {
            devicePaths,
            programId: record.programId,
            programName: record.programName,
            programType: record.programType,
          },
        })

        return
      }
      if (type === 'detail') {
        setDetailVisible(true)
        setProjectId(record.projectId)
        setProgramId(record.programId)
        setProgramName(record.programName)

        let strategyContent: any[] = [{}]
        if (isJSON(record.strategyContent)) {
          strategyContent = JSON.parse(record.strategyContent)
        }
        let devicePaths = []
        if (isJSON(record.devicePaths)) {
          devicePaths = JSON.parse(record.devicePaths)
        }
        const formatStrategyContent = strategyContent?.map((item: any) => ({
          chooseData1:
            item.dateChoose === 'week'
              ? item.chooseData?.map((d: string) => WEEK_DAY_MAP.get(+d))?.join('、')
              : '',
          chooseData2: item.dateChoose === 'custom' ? item.chooseData?.join('~') : '',
          params: item.param?.map((p: any) => ({
            param: `${p.start}~${p.end}`,
          })),
        }))

        console.log(formatStrategyContent)

        const dateChoose = strategyContent?.[0]?.dateChoose ?? 'day'
        const devIds = devicePaths
          ?.filter((item: string) => item.startsWith('device-'))
          ?.map((item: string) => item.replace('device-', ''))

        setDeviceIds(devIds)

        form.setFieldsValue({
          ...record,
          dateChoose,
          dateChooseName: PROGRAM_PERIOD_MAP.get(dateChoose),
          strategyContent: formatStrategyContent,
          deviceId: devIds,
          device: {
            devicePaths,
            programId: record.programId,
            programName: record.programName,
          },
        })
        // setDetailData(record)
        // fetchFloorTreeOptions({ projectId: record.projectId })
        return
      }
      if (type === 'delete') {
        dispatchDelPublishPlan({ id: record.id }, () => {
          setPage({ pageNum: 1 })
          updateFilters()
        })
        return
      }
    },
    [addForm, dispatchDelPublishPlan, form, setPage, updateFilters],
  )

  const onShowChange = useCallback(
    (record: any, checked) => {
      dispatchEnablePublishPlan(
        {
          id: record.id,
          enableStatus: checked ? 1 : 0,
        },
        () => {
          setPage({ pageNum: 1 })
          updateFilters()
        },
      )
    },
    [dispatchEnablePublishPlan, setPage, updateFilters],
  )

  const [columns] = useColumns(onShowChange, handleAction)

  const onCancel = useCallback(() => {
    setShowModal(false)
    addForm?.resetFields()
    setEdit(false)
    setPlanId(undefined)
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values)

      if (!edit) {
        //新增
        dispatchAddPublishPlan.run({ ...values }, () => {
          setPage({ pageNum: 1 })
          updateFilters()
          setShowModal(false)
          onCancel()
        })
      } else {
        //编辑
        dispatchModifyPublishPlan.run({ ...values, id: planId }, () => {
          setPage({ pageNum: 1 })
          updateFilters()
          onCancel()
        })
      }
    },
    [
      dispatchAddPublishPlan,
      dispatchModifyPublishPlan,
      edit,
      onCancel,
      planId,
      setPage,
      updateFilters,
    ],
  )

  const onSearch = () => {
    setPage({ pageNum: 1 })
    updateFilters()
  }
  const onReset = () => {
    filterForm.resetFields()
    onSearch()
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    setShowModal(true)
                  }}
                >
                  新增计划
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select options={projectOptions} placeholder="请选择项目" style={{ width: 180 }} />
          </Form.Item>
          <Form.Item name="searchKey">
            <Input placeholder="请输入计划名称" style={{ width: 190 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={publishPlanList}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || ctrlLoading}
      />

      <AddModel
        showModal={showModal}
        form={addForm}
        onFinish={onFinish}
        onCancel={onCancel}
        onOk={() => {
          addForm.submit()
        }}
        edit={edit}
        projectOptions={projectOptions}
        mediaOptions={mediaOptions}
        confirmLoading={dispatchAddPublishPlan.loading || dispatchModifyPublishPlan.loading}
      />

      {/* <Modal
        visible={detailVisible}
        title="详情"
        width={460}
        onCancel={onDetailCancel}
        footer={[
          <Button key="back" onClick={onDetailCancel}>
            返回
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailMap}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal> */}
      <Detail
        form={form}
        projectId={projectId}
        deviceIds={deviceIds}
        programId={programId}
        programName={programName}
        showModal={detailVisible}
        onClose={() => setDetailVisible(false)}
      />
    </Main>
  )
}
export default ReleasePlan
