import { useLocation, useNavigate, useParams } from 'react-router-dom'
import styles from './index.module.less'
import cx from 'classnames'
import Tree from './tree'
import { blobToFile } from '@/utils/file'
import MainWithCard from '@/layouts/withCard'
import { Back, Button, Form, Modal } from '@components'
import { Card, Checkbox, Col, DatePicker, message, Row } from 'antd'
import { CloseOutlined } from '@ant-design/icons'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EnergyGraph } from '@/api/energy'
import EditForm, { EditRef } from './edit'
import { useApi } from '@hooks'
import Canvas, { IRef } from './canvas'
import CreateForm from './create'
import { MenuKey } from './const'
import EditTemplate from './edit-template'
import dayjs, { Dayjs } from 'dayjs'
const UPLOADURL = '/platform/energy/template/upload'

const ModelEdit: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [modal, contextHolder] = Modal.useModal()

  const { id } = useParams<{ id: string }>()

  const graph = useRef<IRef>({})
  const editRef = useRef<EditRef>({})

  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()

  const { useEnergyModelApi } = useApi('EnergyGraph')
  const {
    treeData,
    queryEnergyModelTreeApi,
    updateEnergyModelNodeApi,
    deleteEnergyModelNodeApi,
    releaseEnergyModelApi,
    cutEnergyModelApi,
    copyEnergyModelTempApi,
    changeEnergyModelTopApi,
  } = useEnergyModelApi()

  const treeList = useMemo(() => {
    const list: EnergyGraph.ResGraphModelTreeData[] = []
    const iterateFn = (arr: EnergyGraph.ResGraphModelTreeData[]) => {
      arr.forEach((item) => {
        if (item.hasChild) {
          iterateFn(item.children)
        }
        list.push(item)
      })
    }
    iterateFn(treeData ? [treeData] : [])
    return list
  }, [treeData])

  const [createForm] = Form.useForm()
  const screenRef = useRef<HTMLDivElement>(null)
  const [collapse, setCollapse] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const [visible, setVisible] = useState(false)

  const [queryDate, setQueryDate] = useState<Dayjs | null>(dayjs().subtract(1, 'day'))

  const openCollapse = () => {
    setIsEdit(false)
    setCollapse(true)
  }
  const closeCollapse = () => {
    setIsEdit(false)
    setCollapse(false)
  }

  const [subitemId, setSubitemId] = useState<string>()

  const subitemName = useMemo(() => {
    return treeList.find((v) => v.id === subitemId)?.subItemName
  }, [subitemId])
  const onSelectNode = (nodeData: EnergyGraph.ResGraphModelTreeData) => {
    setSubitemId(nodeData.id)
    setIsEdit(true)
    setCollapse(true)
  }
  const getNodeDataById = useCallback(
    (id?: string) => {
      let nodeData: any = null
      if (id === undefined || treeData === undefined) return null
      if (id == treeData.id) return treeData
      const fn = (tree) => {
        if (tree.hasChild) {
          for (let idx = 0; idx < tree.children.length; idx++) {
            if (tree.children[idx].id == id) {
              nodeData = tree.children[idx]
              break
            } else {
              fn(tree.children[idx])
            }
          }
        }
      }
      fn(treeData)
      return nodeData
    },
    [treeData],
  )

  const [filterId, setFilterId] = useState<React.Key>()
  const onSelectTree = (v: React.Key[]) => {
    setFilterId(v[0])
  }
  const filterTreeData = useMemo(() => {
    if (!filterId) return treeData
    return getNodeDataById(filterId as string)
  }, [filterId, getNodeDataById, treeData])

  const selectedId = useRef<string>()
  const cutId = useRef<string>()
  const modeKey = useRef<MenuKey>()
  const [energyTypeId, setEnergyTypeId] = useState<number>()
  const handleMenu = useCallback(
    (key: MenuKey, id?: string) => {
      selectedId.current = id
      modeKey.current = key
      if (key === MenuKey.CHILDREN) {
        setVisible(true)
        const nodeData = getNodeDataById(selectedId.current)
        createForm.setFieldValue('parentName', nodeData.subItemName)
      }
      if (key === MenuKey.SIBLING) {
        setVisible(true)
        const nodeData = getNodeDataById(selectedId.current)
        const parentNodeData = getNodeDataById(nodeData.parentId)
        createForm.setFieldValue('parentName', parentNodeData.subItemName)
      }
      if (key === MenuKey.DELETE) {
        if (id !== undefined) {
          deleteEnergyModelNodeApi.run({ subItemId: id }, fetchTree)
        }
      }
      if (key === MenuKey.CUT) {
        cutId.current = selectedId.current
      }
      if (key === MenuKey.PASTE) {
        if (!cutId.current || !selectedId.current) return
        const params = {
          cutId: cutId.current,
          pasteId: selectedId.current,
        }
        cutEnergyModelApi.run(params, fetchTree)
      }
      if (key === MenuKey.DETAIL) {
        setSubitemId(selectedId.current)
        setIsEdit(true)
        setCollapse(true)
      }
      if (key === MenuKey.TEMP) {
        const nodeData = getNodeDataById(id)
        setEnergyTypeId(nodeData.energyTypeId)
        setVisibleTemp(true)
      }
    },
    [getNodeDataById],
  )

  const [visibleTemp, setVisibleTemp] = useState(false)
  const onCancelTemp = () => {
    setVisibleTemp(false)
  }
  const onFinishTemp = useCallback(
    (values: number) => {
      if (!selectedId.current) return
      const params = {
        templateId: values,
        pasteId: selectedId.current,
      }
      copyEnergyModelTempApi.run(params, () => {
        onCancelTemp()
        fetchTree()
      })
    },
    [selectedId],
  )
  // 创建子节点或父节点
  const onFinish = useCallback(
    (values: any) => {
      if (typeof id === 'string') {
        const nodeData = getNodeDataById(selectedId.current)
        const params: any = {
          modelId: +id,
          subItemName: values.subItemName,
          subTypeCode: values.subTypeCode.join('/'),
          addModelSubitemFieldRequestList: values.addTemplateSubitemFieldList,
        }
        if (modeKey.current === MenuKey.CHILDREN) {
          params.parentId = selectedId.current
          params.level = nodeData.level + 1
        }
        if (modeKey.current === MenuKey.SIBLING) {
          const parentNodeData = getNodeDataById(nodeData.parentId)
          params.parentId = parentNodeData.id
          params.level = nodeData.level
        }
        updateEnergyModelNodeApi.run(params, () => {
          onCancel()
          fetchTree()
        })
      }
    },
    [updateEnergyModelNodeApi.run, getNodeDataById],
  )
  const onCancel = () => {
    setVisible(false)
    createForm.resetFields()
  }
  // 上传图片
  const uploadPicture = useCallback(
    async (dataUrl: Blob) => {
      // const _file = dataUrlToFile(dataUrl, `${new Date().getTime()}.png`)
      dataUrl.name = `${new Date().getTime()}.png`
      const _file = blobToFile(dataUrl)
      const res = await dispatchUploadFile(
        { file: _file },
        { __NO_SURVEY__: true, loading: false },
        UPLOADURL,
      )
      return res
    },
    [dispatchUploadFile],
  )

  // 保存为草稿 或 发布
  const saveRelease = useCallback(
    (status: number) => {
      if (id === undefined) return
      if (editRef.current.canEdit) {
        message.warning(`请先保存编辑分项或取消编辑分项。`)
      } else {
        const params = {
          modelId: +id,
          modelStatus: status,
          imgUrl: '',
        }
        graph.current.toPNG?.().then(async (dataUri) => {
          const imgUrl = await uploadPicture(dataUri)
          if (!imgUrl) return
          params.imgUrl = imgUrl
          if (status) {
            let isTop: boolean = false
            modal.confirm({
              getContainer: () => document.getElementById('screenRef') || document.body,
              title: location.state.isFirst
                ? `确定发布能模型吗?`
                : `修改已发布的能耗模型，仅影响次日后的模型能耗数据。确定发布到能耗模板库吗?`,
              footer: (_, { OkBtn, CancelBtn }) => {
                return (
                  <Row justify="space-between" align="middle">
                    <Col>
                      <Checkbox
                        onChange={(e) => {
                          isTop = e.target.checked
                        }}
                      >
                        置顶
                      </Checkbox>
                    </Col>
                    <Col>
                      <CancelBtn />
                      <OkBtn />
                    </Col>
                  </Row>
                )
              },
              centered: true,
              onOk: () => {
                releaseEnergyModelApi.run(params, () => {
                  if (isTop) {
                    changeEnergyModelTopApi.run({ modelId: +id, isTop: 1 }, () =>
                      navigate('/lighting/energyManage/model', { replace: true }),
                    )
                  } else {
                    navigate('/lighting/energyManage/model', { replace: true })
                  }
                })
              },
            })
          } else {
            releaseEnergyModelApi.run(params, () => navigate(-1))
          }
        })
      }
    },
    [id, location.state.isFirst, editRef],
  )

  const fetchTree = useCallback(() => {
    if (typeof id === 'string') {
      const params = {
        modelId: +id,
        queryDate: queryDate ? queryDate.format('YYYY-MM-DD') : undefined,
      }
      if (!location.state.isPreview) {
        delete params.queryDate
      }
      queryEnergyModelTreeApi.run(params)
    }
  }, [id, queryDate, location])
  useEffect(() => {
    fetchTree()
  }, [fetchTree])

  return (
    <div ref={screenRef} id="screenRef">
      <MainWithCard
        noGap
        card={
          <div className={styles.tool}>
            <Back dir="rtl" text="模型管理" />
            {location.state.isPreview ? (
              <DatePicker
                onChange={(v) => setQueryDate(v)}
                value={queryDate}
                allowClear={false}
                disabledDate={(cur) => cur && dayjs().subtract(1, 'day').isBefore(cur)}
              />
            ) : (
              <Button.Group>
                <Button onClick={() => saveRelease(0)}>保存草稿</Button>
                <Button onClick={() => saveRelease(1)}>模板发布</Button>
              </Button.Group>
            )}
          </div>
        }
        mainClassName={styles.main}
        className={cx({ [styles.fullscreen]: isFull })}
      >
        <Row style={{ height: '100%' }}>
          <Col span={collapse ? 18 : 24} style={{ width: '100%' }}>
            <Canvas
              ref={graph}
              treeData={filterTreeData}
              openCollapse={openCollapse}
              screenRef={screenRef}
              isFull={isFull}
              onChangeFull={(bool) => setIsFull(bool)}
              onSelectNode={onSelectNode}
              onMenu={handleMenu}
            />
          </Col>
          {collapse && (
            <Col span={collapse ? 6 : 0} style={{ paddingLeft: '12px' }}>
              <Card
                title={isEdit ? subitemName : '大纲'}
                extra={
                  <Button
                    shape="circle"
                    size="small"
                    type="text"
                    icon={<CloseOutlined />}
                    onClick={closeCollapse}
                  />
                }
                size="small"
                style={{ height: '100%' }}
                className={styles.card}
              >
                {isEdit ? (
                  <EditForm
                    ref={editRef}
                    subitemId={subitemId}
                    onUpdata={fetchTree}
                    treeList={treeList}
                    queryDate={queryDate}
                  />
                ) : (
                  <Tree treeData={treeData ? [treeData] : undefined} onSelect={onSelectTree} />
                )}
              </Card>
            </Col>
          )}
        </Row>
        <CreateForm
          visible={visible}
          form={createForm}
          onCancel={onCancel}
          addChild={false}
          onFinish={onFinish}
          getContainer={() => document.getElementById('screenRef') || document.body}
        />
        <EditTemplate
          energyTypeId={energyTypeId}
          projectId={location.state.projectId}
          visible={visibleTemp}
          onFinish={onFinishTemp}
          onCancel={onCancelTemp}
          getContainer={() => document.getElementById('screenRef') || document.body}
        />
      </MainWithCard>
      {contextHolder}
    </div>
  )
}
export default ModelEdit
