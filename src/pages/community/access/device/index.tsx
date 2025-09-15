import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'
import {
  Table,
  Query,
  ButtonSeries,
  Button,
  Form,
  Modal,
  StatisCardNew,
  NewTitle,
} from '@/components'
import { useColumns } from './hooks'
import Detail from './detail'
import Bind from './bind'
import Password from './password'
import { Select } from 'antd'
import type { ListType } from '@/api/community/access/device'
import { BindStatusOptions } from '@/assets/define/const'
import { withAMap } from '@/hoc'

const AccessDevice: React.FC = () => {
  const { useAccessDeviceApi, useAccessDevicePwdApi } = useApi('AccessDevice')
  const {
    statistic,
    fetchDeviceStatistic,
    fetchDeviceList,
    deviceList,
    total,
    dispatchReleaseDevice,
    remoteOpenAccess,
    loading,
  } = useAccessDeviceApi()
  const { fetchDevicePwd, password } = useAccessDevicePwdApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useProjectDetailApi } = useApi('Project')
  const { fetchProjectDetail } = useProjectDetailApi()

  const [filterForm] = Form.useForm()
  const [detailForm] = Form.useForm()
  const [bindForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  const [bindStatus, setBindStatus] = useState<number>()
  const [showDetail, setShowDetail] = useState(false)
  const [showBind, setShowBind] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [info, setInfo] = useState<ListType>()
  const [id, setId] = useState<number>()
  const [projectId, setProjectId] = useState<number>()
  const [productId, setProductId] = useState<number>()
  const [deviceId, setDeviceId] = useState('')
  // const [deviceName, setDeviceName] = useState('')
  const [passDeviceName, setPassDeviceName] = useState('')
  const [actionType, setActionType] = useState<'edit' | 'bind'>('bind')
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 获取列表
  const fetchList = useCallback(() => {
    fetchDeviceList({
      ...page,
      ...filters,
      bindStatus,
    })
  }, [bindStatus, fetchDeviceList, filters, page])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 状态选择查询
  const handleSelectStatus = useCallback((value) => {
    updateFilters()
    setBindStatus(value === -1 ? undefined : value)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 统计数据
  const statisData = useMemo(() => {
    return [
      {
        key: 1,
        label: '设备总数',
        value: statistic?.total,
      },
      {
        key: 2,
        label: '当前在线',
        value: statistic?.onLine,
      },
      {
        key: 3,
        label: '未激活',
        value: statistic?.notActive,
      },
      {
        key: 4,
        label: '离线设备',
        value: statistic?.offLine,
      },
    ]
  }, [statistic])
  // 详情
  const handleDetail = useCallback(
    (record: ListType) => {
      setShowDetail(true)
      setInfo(record)
      setId(record.id)
      setProjectId(record.projectId)

      const { longitude, latitude } = record
      const split = longitude && latitude ? ',' : ''
      const lng = longitude || ''
      const lat = latitude || ''
      const lnglat = lng || lat ? `${lng + split + lat}` : lng + split + lat
      const detailTopInfo = { ...record, lnglat }
      detailForm.setFieldsValue(detailTopInfo)
    },
    [detailForm],
  )
  // 绑定
  const handleBind = useCallback(
    async (record: ListType) => {
      let lng = ''
      let lat = ''
      const res = await fetchProjectDetail({ projectId: record.projectId })
      if (res) {
        lng = res.longitude
        lat = res.latitude
      }
      bindForm.setFieldsValue({
        ...record,
        gnote: lng ? lng + ',' + lat : undefined,
      })
      setInfo(record)
      setId(record.id)
      setProjectId(record.projectId)
      setShowBind(true)
      setActionType('bind')
    },
    [bindForm, fetchProjectDetail],
  )
  const [modal, contextHolder] = Modal.useModal()
  // 设备解绑
  const handleRelease = useCallback(
    (record: ListType) => {
      modal.confirm({
        title: '确定对设备进行解绑？',
        centered: true,
        onOk: () => {
          dispatchReleaseDevice(
            {
              id: record.id,
            },
            fetchList,
          )
        },
      })
    },
    [dispatchReleaseDevice, fetchList, modal],
  )
  // 下发密码
  const handlePass = useCallback(
    async (record: ListType) => {
      console.log(record)
      setDeviceId(record.deviceId)
      // setDeviceName(record.deviceName)
      setProductId(record.productId)
      setProjectId(record.projectId)
      setId(record.id)
      setPassDeviceName(
        (record.buildName || '') + (record.accessTypeName || '') + record.deviceName,
      )
      if (!record.productId || !record.deviceId || !record.projectId || !record.id) {
        return
      }
      await fetchDevicePwd({
        productId: record.productId,
        deviceId: record.deviceId,
        projectId: record.projectId,
        id: record.id,
      })
      setShowPass(true)
    },
    [fetchDevicePwd],
  )
  // 表格操作
  const handleTableActions = useCallback(
    (type: string, record: ListType) => {
      switch (type) {
        case 'detail':
          handleDetail(record)
          break
        case 'bind':
          if (record.bindStatus === 1) {
            // 解绑
            handleRelease(record)
            return
          }
          // 绑定
          handleBind(record)
          break
        case 'password':
          handlePass(record)
          break
        default:
          break
      }
    },
    [handleBind, handleDetail, handlePass, handleRelease],
  )

  const onSwitch = (record: ListType, openModel: number) => {
    modal.confirm({
      title: `确定将门禁【${record.deviceName}】${openModel === 1 ? '打开' : '设为常开'}？`,
      centered: true,
      onOk: async () => {
        await remoteOpenAccess({
          deviceId: record.deviceId,
          openModel,
        })
        setPage((p) => ({ ...p }))
      },
    })
  }
  // 表格操作栏
  const [columns] = useColumns(handleSelectStatus, handleTableActions, onSwitch)
  // 编辑
  const handleEdit = useCallback(() => {
    setShowBind(true)
    setActionType('edit')
    if (info) {
      const openMode = info.openMode?.split(',')
      const openModeName = info.openModeName?.split('/')
      bindForm.setFieldsValue({
        ...info,
        openMode: openMode?.map((item, idx) =>
          JSON.stringify({
            id: item,
            name: openModeName?.[idx],
          }),
        ),
        accessType: JSON.stringify({
          id: info.accessType,
          name: info.accessTypeName,
        }),
        build: JSON.stringify({
          id: info.buildId,
          name: info.buildName,
        }),
        gnote: `${info.longitude},${info.latitude}`,
      })
    }
  }, [bindForm, info])
  // 绑定提交
  const onBindFinish = useCallback(
    (values) => {
      setShowBind(false)
      setPage((p) => ({ ...p, pageNum: 1 }))
      if (actionType === 'edit') {
        const { longitude, latitude } = values
        const split = longitude && latitude ? ',' : ''
        const lng = longitude || ''
        const lat = latitude || ''
        const lnglat = lng || lat ? `${lng + split + lat}` : lng + split + lat
        const detailTopInfo = { ...values, lnglat }
        detailForm.setFieldsValue(detailTopInfo)
        setInfo((o) => ({
          ...o,
          ...values,
        }))
      }
    },
    [actionType, detailForm],
  )

  useEffect(() => {
    fetchDeviceStatistic()
  }, [fetchDeviceStatistic])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!showDetail) {
      setId(undefined)
    }
  }, [showDetail])
  return (
    <Main>
      <StatisCardNew data={statisData} />
      <NewTitle>
        <Form form={filterForm} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="选择项目"
              allowClear
              style={{ width: 200 }}
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="isBind">
            <Select
              placeholder="绑定状态"
              allowClear
              style={{ width: 180 }}
              options={BindStatusOptions}
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder="输入设备名称搜索" style={{ width: 200 }} />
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
        dataSource={deviceList}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX={'1370px'}
        loading={loading}
      />
      <Detail
        visible={showDetail}
        onClose={() => {
          setShowDetail(false)
        }}
        form={detailForm}
        record={info}
        id={id}
        onEdit={handleEdit}
      />
      <Bind
        form={bindForm}
        showModal={showBind}
        onCancel={() => {
          setShowBind(false)
        }}
        onSuccess={onBindFinish}
        projectId={projectId}
        id={id}
        title={actionType === 'bind' ? '门禁绑定' : '门禁编辑'}
        actionType={actionType}
      />
      <Password
        visible={showPass}
        onCancel={() => setShowPass(false)}
        id={id}
        productId={productId}
        projectId={projectId}
        deviceId={deviceId}
        deviceName={passDeviceName}
        password={password}
      />
      {contextHolder}
    </Main>
  )
}
export default withAMap(AccessDevice)
