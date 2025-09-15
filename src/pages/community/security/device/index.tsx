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
  NewTitle,
  StatisCardNew,
} from '@/components'
import { useColumns } from './const'
import { Select } from 'antd'
import Video from './video'
// import { AddForm } from './bindForm'
import BindForm from './bind'
import Snapshot from '../monitor/screen/snapshot'
import { dataUrlToFile } from '@/utils/file'
import Detail from './detail'
// import { BindStatusOptions } from '@/assets/define/const'
import type { DeviceDataType } from '../monitor/screen/snapshot'
import type { ListType } from '@/api/community/security/device'
import { withAMap } from '@/hoc'

const SecurityDevice: React.FC = () => {
  const { useSecurityDeviceApi, useDeleteDeviceApi, useAddDeviceApi, useUpdateDeviceApi } =
    useApi('SecurityDevice')
  const { dispatchDeleteDevice } = useDeleteDeviceApi()
  const { dispatchAddDevice, loading: addLoading } = useAddDeviceApi()
  const { dispatchUpdateDevice, loading: updateLoading } = useUpdateDeviceApi()
  const { total, deviceList, fetchDeviceStatistic, statistic, fetchDeviceList, loading } =
    useSecurityDeviceApi()
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useProjectDetailApi } = useApi('Project')
  const { fetchProjectDetail } = useProjectDetailApi()

  const [filterForm] = Form.useForm()
  const [bindForm] = Form.useForm()
  const [snapForm] = Form.useForm()

  const [projectId, setProjectId] = useState<number>(0)
  const [id, setId] = useState<number>(0)
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('绑定')
  const [showVideo, setShowVideo] = useState(false)
  const [videoSource, setVideoSource] = useState('')
  const [productCode, setProductCode] = useState('')
  const [videoPlayPlugin, setVideoPlayPlugin] = useState<number>()
  const [accessToken, setAccessToken] = useState<string>()
  const [deviceName, setDeviceName] = useState('')
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [shotImg, setShotImg] = useState('')
  const [projectName, setProjectName] = useState('')
  const [deviceData, setDeviceData] = useState<DeviceDataType>()
  const [eventImage, setEventImage] = useState<File>()
  const [eventTime, setEventTime] = useState('')
  const [showDetail, setShowDetail] = useState(false)
  const [row, setRow] = useState<ListType>()
  const [isEdit, setIsEdit] = useState(false)
  const [isRelease, setIsRelease] = useState(false)
  const [isPtzControl, setIsPtzControl] = useState(0)
  const [deviceStatus, setDeviceStatus] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 获取列表
  const fetchList = useCallback(() => {
    fetchDeviceList({
      ...page,
      ...filters,
      deviceStatus,
    })
  }, [deviceStatus, fetchDeviceList, filters, page])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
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
        label: '在线数',
        value: statistic?.onLine,
      },
      {
        key: 3,
        label: '离线数',
        value: statistic?.offLine,
      },
      {
        key: 4,
        label: '公区设备',
        value: statistic?.publicAreaEquipment,
      },
    ]
  }, [statistic])

  // 详情数据
  const detailData = useMemo(() => {
    if (!row) {
      return
    }
    const { longitude, latitude, buildName, houseName, spaceName } = row
    const split = longitude && latitude ? ',' : ''
    const lng = longitude || ''
    const lat = latitude || ''
    const lnglat = lng || lat ? `${lng + split + lat}` : lng + split + lat
    const space =
      (buildName ? `${buildName}-` : '') + (houseName ? `${houseName}-` : '') + (spaceName || '')

    return {
      projectName: row.projectName,
      deviceName: row.deviceName,
      deviceId: row.deviceId,
      deviceStatus: row.deviceStatus,
      devGroupName: row.devGroupName,
      publicArea: row.publicArea,
      devSceneName: row.devSceneName,
      bindStatus: row.bindStatus,
      supplierName: row.supplierName,
      lnglat: lnglat || '--',
      space: space || '--',
    }
  }, [row])

  //绑定
  const handleBind = useCallback(
    async (record?: ListType, editFlag?: boolean) => {
      console.log(record)
      if (!record) {
        return
      }
      setRow(record)
      const devSceneIds = record.devScene?.split(',')
      const devSceneNames = record.devSceneName?.split(',')
      const devScene = devSceneIds?.map((dev, idx) => ({
        key: dev,
        value: dev,
        label: devSceneNames[idx],
      }))

      let lng = record.longitude
      let lat = record.latitude

      if (!editFlag) {
        const res = await fetchProjectDetail({ projectId: record.projectId })
        if (res) {
          lng = res.longitude
          lat = res.latitude
        }
      }

      bindForm.setFieldsValue({
        ...record,
        devGroup: {
          key: record.devGroup,
          value: record.devGroup,
          label: record.devGroupName,
        },
        devScene,
        gnote: lng ? lng + ',' + lat : undefined,
        building: {
          key: record.buildId,
          value: record.buildId,
          label: record.buildName,
        },
        house: {
          key: record.houseId,
          value: record.houseId,
          label: record.houseName,
        },
        buildName: record.buildName,
        houseName: record.houseName,
      })

      setShowModal(true)
      setIsEdit(!!editFlag)
      setProjectId(record.projectId)
      setId(record.id)
    },
    [bindForm, fetchProjectDetail],
  )
  // 设备解绑
  const handleRelease = useCallback(
    (record?: ListType) => {
      setIsRelease(true)
      if (!record) {
        return
      }
      Modal.confirm({
        title: '确定对设备进行解绑？',
        onOk: () => {
          dispatchDeleteDevice(
            {
              id: record.id,
            },
            () => {
              setPage((p) => ({ ...p, pageNum: 1 }))
              setRow((r) => {
                if (!r) {
                  return r
                }
                return {
                  ...r,
                  spaceName: '',
                  latitude: '',
                  longitude: '',
                  buildName: '',
                  houseName: '',
                  devGroupName: '',
                  publicArea: null,
                  bindStatus: 0,
                  devSceneName: '',
                }
              })
            },
          )
        },
      })
    },
    [dispatchDeleteDevice],
  )
  const handleVideo = useCallback(
    async (record: ListType) => {
      const { id: devId } = record
      const res = await fetchAliyunVideoLive({ devId })
      if (!res) {
        return
      }
      setShowVideo(true)
      setId(devId)
      setIsPtzControl(record.isPtzControl)
      setProjectName(record.projectName)
      setDeviceName(record.deviceName)
      setVideoSource(res.wsVideoUrl || res.videoUrl)
      setProductCode(res.productCode)
      setVideoPlayPlugin(res.videoPlayPlugin)
      setAccessToken(res.accessToken)
      setDeviceData({
        deviceId: record.deviceId,
        deviceName: record.deviceName,
        spaceName: record.spaceName,
      })
    },
    [fetchAliyunVideoLive],
  )
  // 详情
  const handleDetail = useCallback((record: ListType) => {
    setRow(record)
    setShowDetail(true)
  }, [])
  // 表格操作
  const handleTableActions = useCallback(
    (type: string, record: ListType) => {
      switch (type) {
        case 'picture':
          handleVideo(record)
          break
        case 'detail':
          handleDetail(record)
          break
        case 'bind':
          if (record.bindStatus === 1) {
            handleRelease(record)
          } else {
            handleBind(record, false)
            setTitle('绑定')
            setIsRelease(false)
          }
          break
        case 'edit':
          handleBind(record, true)
          setTitle('编辑')
          setIsRelease(false)
          break

        default:
          break
      }
    },
    [handleBind, handleDetail, handleRelease, handleVideo],
  )
  // 状态选择查询
  const handleSelectStatus = useCallback((value) => {
    updateFilters()
    setDeviceStatus(value === -1 ? undefined : value)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 表格操作栏
  const [columns] = useColumns(handleSelectStatus, handleTableActions)
  const onFinish = useCallback(
    (values) => {
      const cb = () => {
        setShowModal(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      }
      if (isEdit) {
        dispatchUpdateDevice(
          {
            ...values,
            spaceId: row?.spaceId,
            buildId: row?.buildId,
            buildName: row?.buildName,
            houseId: row?.houseId,
            houseName: row?.houseName,
            longitude: row?.longitude,
            latitude: row?.latitude,
          },
          cb,
        )
        return
      }
      dispatchAddDevice(values, cb)
    },
    [dispatchAddDevice, dispatchUpdateDevice, isEdit, row],
  )
  // 截图
  const onSnapshot = useCallback((url: string, time: string) => {
    setShotImg(url)
    setShowSnapshot(true)
    setEventTime(time)
    setEventImage(dataUrlToFile(url, `${new Date().getTime()}.png`))
  }, [])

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
    if (!showVideo) {
      setVideoSource('')
    }
  }, [showVideo])

  useEffect(() => {
    if (isRelease) {
      return
    }
    setRow((r) => {
      if (!r) {
        return r
      }
      const _r = deviceList.find((dev) => dev.id === r.id)
      return _r
    })
  }, [deviceList, isRelease])

  return (
    <Main>
      <StatisCardNew data={statisData} />
      <NewTitle>
        <Form form={filterForm} width="auto" layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              placeholder="请选择项目"
              allowClear
              style={{ width: 200 }}
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          {/* <Form.Item name="isBind">
                <Select
                  placeholder="绑定状态"
                  allowClear
                  style={{ width: 180 }}
                  options={BindStatusOptions}
                />
              </Form.Item> */}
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
        rowKey={'id'}
        loading={loading}
      />
      <BindForm
        form={bindForm}
        showModal={showModal}
        title={title}
        projectId={projectId}
        id={id}
        onFinish={onFinish}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => bindForm.submit()}
        confirmLoading={addLoading || updateLoading}
      />
      <Video
        visible={showVideo}
        deviceName={deviceName}
        onSnapshot={onSnapshot}
        onCancel={() => setShowVideo(false)}
        src={videoSource}
        productCode={productCode}
        accessToken={accessToken}
        devId={id}
        isPtzControl={isPtzControl}
        videoPlayPlugin={videoPlayPlugin}
      />
      <Snapshot
        form={snapForm}
        visible={showSnapshot}
        url={shotImg}
        devId={id}
        deviceData={deviceData}
        projectName={projectName}
        eventTime={eventTime}
        eventImage={eventImage}
        onSuccess={() => setShowSnapshot(false)}
        onCancel={() => setShowSnapshot(false)}
      />
      <Detail
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        data={detailData}
        onRelease={() => handleRelease(row)}
        onBind={() => {
          handleBind(row, false)
          setTitle('绑定')
          setIsRelease(false)
        }}
        onEdit={() => {
          handleBind(row, true)
          setTitle('编辑')
          setIsRelease(false)
        }}
      />
    </Main>
  )
}
export default withAMap(SecurityDevice)
