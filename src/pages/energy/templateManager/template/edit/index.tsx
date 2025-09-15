import { useLocation, useNavigate, useParams } from 'react-router-dom'
import styles from './index.module.less'
import cx from 'classnames'
import Tree from './tree'
import { blobToFile } from '@/utils/file'

import MainWithCard from '@/layouts/withCard'
import { Back, Button, Form, Modal } from '@components'
import { Card, Checkbox, Col, message, Row } from 'antd'
import { CloseOutlined } from '@ant-design/icons'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EnergyGraph } from '@/api/energy'
import EditForm, { EditRef } from './edit'
import { useApi } from '@hooks'
import Canvas, { IRef } from './canvas'
import CreateForm from './create'
import { MenuKey } from './const'
import EditTemplate from './edit-template'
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

  const { useEnergyGraphApi, useEnergyTemplateApi } = useApi('EnergyGraph')
  const {
    treeData,
    queryGraphTreeDataApi,
    editGraphTreeDataNodeApi,
    deleteGraphTreeNodeApi,
    updateGraphTreeDataApi,
    cutGRaphTreeDataNodeApi,
    citeGraphTreeDataApi,
  } = useEnergyGraphApi()
  const { topEnergyTemplateApi } = useEnergyTemplateApi()
  const [createForm] = Form.useForm()
  const screenRef = useRef<HTMLDivElement>(null)
  const [collapse, setCollapse] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const [visible, setVisible] = useState(false)

  const openCollapse = () => {
    setIsEdit(false)
    setCollapse(true)
  }
  const closeCollapse = () => {
    setIsEdit(false)
    setCollapse(false)
  }

  const [subitemId, setSubitemId] = useState<string>()
  const onSelectNode = (nodeData: EnergyGraph.ResEnergyGraphTreeData) => {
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

  const treeList = useMemo(() => {
    const list: EnergyGraph.ResEnergyGraphTreeData[] = []
    const iterateFn = (arr: EnergyGraph.ResEnergyGraphTreeData[]) => {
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

  const selectedId = useRef<string>()
  const [addChild, setAddChild] = useState(false)
  const cutId = useRef<string>()
  const modeKey = useRef<MenuKey>()
  const [energyTypeId, setEnergyTypeId] = useState<number>()
  const handleMenu = useCallback(
    (key: MenuKey, id?: string) => {
      selectedId.current = id
      modeKey.current = key
      if (key === MenuKey.CHILDREN) {
        setAddChild(true)
        setVisible(true)
        const nodeData = getNodeDataById(selectedId.current)
        createForm.setFieldValue('parentName', nodeData.subItemName)
      }
      if (key === MenuKey.SIBLING) {
        setAddChild(false)
        setVisible(true)
        const nodeData = getNodeDataById(selectedId.current)
        const parentNodeData = getNodeDataById(nodeData.parentId)
        createForm.setFieldValue('parentName', parentNodeData.subItemName)
      }
      if (key === MenuKey.DELETE) {
        if (id !== undefined) {
          deleteGraphTreeNodeApi.run({ subItemId: id }, fetchTree)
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
        cutGRaphTreeDataNodeApi.run(params, fetchTree)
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
      citeGraphTreeDataApi.run(params, () => {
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
          templateId: +id,
          subItemName: values.subItemName,
          subTypeCode: values.subTypeCode.join('/'),
          addTemplateSubitemFieldList: values.addTemplateSubitemFieldList,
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
        editGraphTreeDataNodeApi.run(params, () => {
          onCancel()
          fetchTree()
        })
      }
    },
    [editGraphTreeDataNodeApi.run, getNodeDataById],
  )
  const onCancel = () => {
    setVisible(false)
    setAddChild(false)
    createForm.resetFields()
  }
  // 上传图片
  const uploadPicture = useCallback(
    async (dataUrl: Blob) => {
      // const _file = dataUrlToFile(dataUrl, `${new Date().getTime()}.png`)
      dataUrl.name = `${new Date().getTime()}.png`
      const _file = blobToFile(dataUrl)
      console.log(_file)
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
      if (editRef.current.subItem) {
        message.warning(`请先保存编辑分项或取消编辑分项。`)
      } else {
        const params = {
          id: +id,
          templateStatus: status,
          imgUrl: '',
        }
        graph.current.toPNG?.().then(async (dataUri) => {
          const imgUrl = await uploadPicture(dataUri)
          if (!imgUrl) return
          params.imgUrl = imgUrl
          if (status) {
            // 发布
            let isTop: boolean = false
            modal.confirm({
              getContainer: () => document.getElementById('screenRef') || document.body,
              title: `确定发布到能耗模板库吗?`,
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
                updateGraphTreeDataApi.run(params, () => {
                  if (isTop) {
                    topEnergyTemplateApi.run({ id: +id, isTop: 1 }, () =>
                      navigate('/lighting/energyManage/template', { replace: true }),
                    )
                  } else {
                    navigate('/lighting/energyManage/template', { replace: true })
                  }
                })
              },
            })
          } else {
            // 草稿
            updateGraphTreeDataApi.run(params, () => navigate(-1))
          }
        })
      }
    },
    [id, isEdit, editRef],
  )

  const fetchTree = useCallback(() => {
    if (id === undefined) return
    queryGraphTreeDataApi.run({ templateId: +id })
  }, [id])
  useEffect(() => {
    fetchTree()
  }, [fetchTree])

  return (
    <div ref={screenRef} id="screenRef">
      <MainWithCard
        noGap
        card={
          <div className={styles.tool}>
            <Back dir="rtl" text="能耗模板" />
            {location.state.isPreview ? null : (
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
              onChangeFull={(bool) => {
                setIsFull(bool)
              }}
              onSelectNode={onSelectNode}
              onMenu={handleMenu}
            />
          </Col>
          {collapse && (
            <Col span={collapse ? 6 : 0} style={{ paddingLeft: '12px' }}>
              <Card
                title={isEdit ? treeData?.subItemName : '大纲'}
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
          addChild={addChild}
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
        {contextHolder}
      </MainWithCard>
    </div>
  )
}
export default ModelEdit
