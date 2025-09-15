/*
 * @Author: linqibin
 * @Date: 2021-12-01 15:54:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-24 17:49:24
 * @Description: 项目设置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState, useCallback, useMemo } from 'react'
import { FuncButton, Map, Search, TdStatusSpan } from '@/components'
import { Form, Drawer } from 'antd'
import { Table } from '@/components'
import { filtersOptions, _columns } from './const'
import { useApi, useColumn, useFilters, useMap, useResize } from '@/hooks'
import { FilterForm, OperateForm } from './form'
import './index.less'
import { Detail } from './detail'
import Main from '@/layouts/main'
import { withAMap } from '@/hoc'
import { Marker } from '@uiw/react-amap-marker'
import { useNetworkStore } from '@store/network'
import { useTranslation } from 'react-i18next'
import modal from 'antd/es/modal'
import ProjectBusinessType from './projectBusinessType/index'
const Project: React.FC = () => {
  const { t } = useTranslation('platform')
  const [size] = useResize()
  const { useProjectApi } = useApi('Project')
  const { useRegionApi } = useApi('Region')
  const { useFetchConstantsApi, useFetchOrgTreeApi } = useApi('Common')
  const { constants, fetchConstants } = useFetchConstantsApi()
  useEffect(() => {
    fetchConstants({
      constantsType: 'project.type',
    })
  }, [fetchConstants])
  const projectTypeOp = useMemo(() => {
    return constants?.map((item) => {
      return {
        label: item.name,
        value: parseInt(item.code, 10),
      }
    })
  }, [constants])
  const {
    fetchProjectList,
    total,
    imagePath,
    projectList,
    dispatchAddOrUpdateProject,
    dispatchDeleteProject,
    dispatchInvokeProject,
    loading,
    confirmLoading,
  } = useProjectApi()
  const { fetchRegionInvokeTree, regionInvokeTree } = useRegionApi()
  const { fetchOrgTree, orgTree } = useFetchOrgTreeApi()
  const network = useNetworkStore((state) => state.network)
  const { amap, lng, lat, handleMapClick, handleSearchAddress, initGnote } = useMap()
  const [filter, setFilter] = useState<any>({})
  const [showModal, setShowModal] = useState(false)
  const [isView, setIsView] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  const [projectId, setProjectId] = useState<number>()
  const [searchAddress, setSearchAddress] = useState('')
  const [gnote, setGnote] = useState({
    lng: '',
    lat: '',
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [form] = Form.useForm()
  const [showDetail, setShowDetail] = useState(false)
  const [projDetailInfo, setProjDetailInfo] = useState<any>()
  const [updataProjectId, setUpdataProjectId] = useState()
  const [status, setStatus] = useState<number>()
  const [proBusVisible, setProBusVisible] = useState(false)
  const [proBusSelOp, setProBusSelOp] = useState([])
  const onCloseDetail = useCallback(() => {
    setShowDetail(false)
    setUpdataProjectId(undefined)
  }, [])
  const marker = useMemo(() => {
    if (network === 'private') {
      return {
        visible: false,
        position: null,
      }
    }
    if (lng && lat) {
      return {
        visible: true,
        position: new AMap.LngLat(lng, lat),
      }
    }
    return {
      visible: false,
      position: new AMap.LngLat(114.057868, 22.543099),
    }
  }, [network, lng, lat])
  const fetchList = useCallback(() => {
    fetchProjectList({
      ...page,
      ...filter,
      status,
    })
  }, [fetchProjectList, page, filter, status])
  const handleFuncClick = useCallback((type) => {
    if (type === 'add') {
      setShowModal(true)
    }
  }, [])
  const handleEdit = useCallback(
    (record) => {
      setProjectId(record.projectId)
      setShowModal(true)
      setGnote({
        lng: record.longitude,
        lat: record.latitude,
      })
      form.setFieldsValue({
        ...record,
        region: [record.province, record.city, record.district],
        gnote: `${record.longitude},${record.latitude}`,
        regionInfo: [
          {
            key: record.provinceCode,
            title: record.province,
          },
          {
            key: record.cityCode,
            title: record.city,
          },
          {
            key: record.districtCode,
            title: record.district,
          },
        ],
        projectImg: record?.projectImg ? [record.projectImg] : [],
        projectBusinessTypeValue: !!record?.projectBusinessTypeValue
          ? JSON.parse(record?.projectBusinessTypeValue)?.map((item) => item.value)
          : [],
        projectDetail: record?.projectDetail ?? '',
        projectType: !!record?.projectType ? parseInt(record?.projectType, 10) : undefined,
      })
    },
    [form],
  )
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteProject(
        {
          pId: record.projectId,
        },
        () => {
          if (projectList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            setFilter((v: any) => ({
              ...v,
            }))
          }
        },
      )
    },
    [dispatchDeleteProject, page.pageNum, projectList.length],
  )
  const handleTableActions = useCallback(
    (type, record: any) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'detail':
          handleEdit(record)
          setIsView(true)
          break
        case 'delete':
          handleDelete(record)
          break
        case 'authPeople':
          setShowDetail(true)
          setProjDetailInfo(record)
          break
        case 'invoke':
          modal.confirm({
            title: t('$您确定要$') + (record.status ? t('$禁用$') : t('$启用$')) + t('$项目吗？$'),
            onOk: () => {
              dispatchInvokeProject(
                {
                  projectId: record.projectId,
                  status: record.status ? 0 : 1,
                },
                {
                  onSuccess: fetchList,
                },
              )
            },
          })
          break
        case 'projectBusiness':
          setProjectId(record.projectId)
          setProBusVisible(true)
          setProBusSelOp(
            !!record?.projectBusinessTypeValue ? JSON.parse(record?.projectBusinessTypeValue) : [],
          )
          break
        default:
          break
      }
    },
    [dispatchInvokeProject, fetchList, handleDelete, handleEdit, t],
  )

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: t('$项目状态$'),
        ellipsis: true,
        // fixed: 'right',
        width: 100,
        filters: filtersOptions,
        onFilter: (v: number) => {
          setStatus(v !== -1 ? v : undefined)
          setFilter((p: any) => ({
            ...p,
          }))
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return <TdStatusSpan status={text} />
        },
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    width: size > 1800 ? 120 : 140,
    actions: ['invoke', 'detail', 'edit', 'authPeople', 'projectBusiness'],
    onClick: handleTableActions,
    fixed: 'right',
    disabled: (actionType, record: any) => {
      return actionType === 'projectBusiness' && !record?.projectBusinessTypeValue
    },
  })
  const onModalFinish = useCallback(
    (values) => {
      const [_lng, _lat] = values.gnote?.split(',')
      dispatchAddOrUpdateProject(
        {
          ...values,
          longitude: _lng,
          latitude: _lat,
          gnote: undefined,
          projectId,
        },
        {
          onSuccess: () => {
            setShowModal(false)
            fetchList()
          },
        },
      )
    },
    [dispatchAddOrUpdateProject, projectId, fetchList],
  )
  useEffect(() => {
    if (updataProjectId && showDetail) {
      setProjDetailInfo(projectList.filter((item) => item.projectId === updataProjectId)[0])
    }
  }, [fetchProjectList, projectList, showDetail, updataProjectId])
  useEffect(() => {
    fetchRegionInvokeTree()
    fetchOrgTree()
  }, [fetchOrgTree, fetchRegionInvokeTree])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setProjectId(undefined)
    }
  }, [showModal, form])
  useEffect(() => {
    if (!showDrawer) {
      setSearchAddress('')
    }
  }, [showDrawer])
  useEffect(() => {
    if (lng && lat) {
      form.setFieldsValue({
        gnote: `${lng},${lat}`,
      })
    }
  }, [lng, lat, form])
  const updataList = useCallback((f) => {
    setUpdataProjectId(f)
    setFilter((v: any) => ({
      ...v,
    }))
  }, [])

  const dataSource = useMemo(() => {
    return projectList.map((item) => ({
      ...item,
      projectTypeName: projectTypeOp.find((o) => o.value === item.projectType)?.label,
    }))
  }, [projectList, projectTypeOp])
  return (
    <Main>
      <FilterForm
        onFinish={(values) => {
          setFilter(values)
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        }}
        regionTree={regionInvokeTree}
        projectTypeOp={projectTypeOp}
      >
        <FuncButton code={['add']} onClick={handleFuncClick} />
      </FilterForm>
      <Table
        rowKey="projectId"
        columns={columns}
        dataSource={dataSource}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        scrollX={1300}
        loading={loading}
      />
      <Detail
        visibility={showDetail}
        onCloseDetail={onCloseDetail}
        projDetailInfo={projDetailInfo}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        updataList={updataList}
      />
      <OperateForm
        form={form}
        orgTree={orgTree}
        regionTree={regionInvokeTree}
        projectId={projectId}
        onFinish={onModalFinish}
        isView={isView}
        imagePath={imagePath}
        projectTypeOp={projectTypeOp}
        onSelectLngLat={() => {
          initGnote(gnote)
          setShowDrawer(true)
        }}
        showModal={showModal}
        onOk={() => {
          form.submit()
        }}
        onCancel={() => {
          setShowModal(false)
          setIsView(false)
        }}
        confirmLoading={confirmLoading}
      />
      <Drawer
        title={`${t('$选取坐标$')}${lng && lat ? '（' + lng + ',' + lat + '）' : ''}`}
        open={showDrawer}
        width={800}
        onClose={() => {
          setShowDrawer(false)
        }}
        closeIcon={<a>{t('$确定$')}</a>}
        className="gnote-picker-drawer"
      >
        <div>
          <Search
            placeholder={t('$试试搜索地址$')}
            onSearch={handleSearchAddress}
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            style={{
              marginBottom: 10,
            }}
          />
          <Map width="100%" height={600} onClick={handleMapClick} ref={amap}>
            <Marker visiable={marker.visible} position={marker.position as any} />
          </Map>
        </div>
      </Drawer>

      <ProjectBusinessType
        projectId={projectId}
        proBusSelOp={proBusSelOp}
        visible={proBusVisible}
        onClose={() => {
          setProBusVisible(false)
          setProjectId(undefined)
          setProBusSelOp([])
        }}
      />
    </Main>
  )
}
export default withAMap(Project)
