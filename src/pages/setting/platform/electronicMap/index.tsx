/*
 * @Author: linqibin
 * @Date: 2024-01-02 09:28:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 08:53:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  Button,
  ButtonSeries,
  Empty,
  Form,
  Modal,
  NewTitle,
  // Select,
  SelectWithCache,
  UploadFile,
} from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LayoutWithFixedLeft from '@/layouts/withFixedLeft'
import Canvas from './canvas'
import styles from './index.module.less'
import AreaList from './area'
import FloorTree from './floor'
import OrgTree from './org'
import { withFullScreen } from '@/hoc'
import type { Graph } from '@antv/x6'
import { Image } from 'antd'
import { UPLOAD_EMAP_URL } from '@/api/setting/platform/electronicMap'
import Main from '@/layouts/main'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { useUserStore } from '@store/user'
const FullScreen = withFullScreen(<Button icon="fullPage">全屏</Button>)
const Layout = (
  props: React.PropsWithChildren<{
    type?: string
    onChange: (v: any) => void
    onProject: (v: number) => void
  }>,
) => {
  if (props.type === 'project') {
    return <Main>{props.children}</Main>
  }
  const tree =
    props.type === 'area' ? (
      <AreaList onChange={props.onChange} onProject={props.onProject} />
    ) : props.type === 'floor' ? (
      <FloorTree onChange={props.onChange} onProject={props.onProject} />
    ) : (
      <OrgTree onChange={props.onChange} />
    )
  return <LayoutWithFixedLeft tree={tree}>{props.children}</LayoutWithFixedLeft>
}
const ElectronicMapMgr: React.FC = () => {
  const { t } = useTranslation('platform')
  const params = useParams<{ type: string }>()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [orgId, setOrgId] = useState<number>()
  const [projectId, setProjectId] = useState<number>()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const { useElectronicMapApi } = useApi('ElectronicMap')
  const { getElectronicMap, emap, setEmap, addElectronicMap, updateElectronicMap } =
    useElectronicMapApi()
  const [visible, setVisible] = useState(false)
  const [areaCode, setAreaCode] = useState<string>()
  const [buildId, setBuildId] = useState<number>()
  const [floorId, setFloorId] = useState<number>()
  useEffect(() => {
    setEmap(undefined)
  }, [params.type, setEmap])
  const getEmap = useCallback(() => {
    if (params.type === 'org' && orgId) {
      getElectronicMap({
        projectId: orgId,
        type: 4,
      })
    }
    if (!projectId) {
      return
    }
    if (params.type === 'project') {
      getElectronicMap({
        projectId,
        type: 1,
      })
    } else if (params.type === 'area' && areaCode) {
      getElectronicMap({
        projectId,
        type: 2,
        areaCode,
      })
    } else if (params.type === 'floor' && floorId) {
      getElectronicMap({
        projectId,
        type: 3,
        areaCode,
        buildId,
        floorId,
      })
    }
  }, [areaCode, buildId, floorId, getElectronicMap, params.type, projectId, orgId])
  useEffect(() => {
    getEmap()
  }, [getEmap])
  const onChange = useCallback(
    (v: any) => {
      console.log(v)
      if (params.type === 'org') {
        setOrgId(v.value)
      } else if (params.type === 'area') {
        setAreaCode(v)
      } else if (params.type === 'floor') {
        setAreaCode(v.areaCode)
        setBuildId(v.parentId)
        setFloorId(v.dataId)
      }
    },
    [params.type],
  )
  const onProject = useCallback((v) => {
    setProjectId(v)
    setAreaCode(undefined)
    setBuildId(undefined)
    setFloorId(undefined)
    setEmap(undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // const { useProjectAreaList } = useApi('ProjectArea')
  // const { getProjectAreaList } = useProjectAreaList()

  // useEffect(() => {
  //   console.log(projectId)
  //   if (params.type !== '1' && projectId) {
  //     getProjectAreaList({ projectId })
  //   }
  // }, [getProjectAreaList, params.type, projectId])

  const [form] = Form.useForm()
  const [isEdit, setIsEdit] = useState(false)
  const [id, setId] = useState<number>()
  const onFinish = (values: any) => {
    let p: any = {
      type: 1,
      projectId,
    }
    if (params.type === 'org') {
      p = {
        type: 4,
        projectId: orgId,
      }
    } else if (params.type === 'area') {
      p = {
        projectId,
        type: 2,
        areaCode,
      }
    } else if (params.type === 'floor') {
      p = {
        projectId,
        type: 3,
        areaCode,
        buildId,
        floorId,
      }
    }
    if (!isEdit) {
      addElectronicMap.run(
        {
          ...values,
          ...p,
        },
        () => {
          setVisible(false)
          getEmap()
        },
      )
    } else {
      p = {
        ...p,
        id,
      }
      updateElectronicMap.run(
        {
          ...values,
          ...p,
        },
        () => {
          setVisible(false)
          getEmap()
        },
      )
    }
  }
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  const canvas = useRef<{
    graph?: Graph
  }>()
  const width = useRef<number>()
  const height = useRef<number>()
  const onFullScreen = useCallback((isFull: boolean) => {
    // console.log(isFull, width.current, height.current)
    setTimeout(() => {
      if (isFull) {
        canvas.current?.graph?.resize(window.innerWidth, window.innerHeight)
      } else {
        canvas.current?.graph?.resize(width.current, height.current)
      }
      canvas.current?.graph?.centerContent()
      canvas.current?.graph?.zoomToFit({
        padding: 0,
      })
    }, 100)
  }, [])
  const [uploadRst, setUploadRst] = useState<string>()
  const [hasButton, setHasButton] = useState(false)
  useEffect(() => {
    if (emap?.imgPath) {
      if (!width.current) {
        const container = document.getElementById('canvas') as HTMLDivElement
        width.current = container.offsetWidth
        height.current = container.offsetHeight
      }
      setTimeout(() => {
        setHasButton(true)
      }, 500)
    } else {
      setHasButton(false)
    }
  }, [emap?.imgPath])
  const onAdd = () => {
    setVisible(true)
    setIsEdit(false)
    form.resetFields()
    setUploadRst('')
  }
  const onEdit = () => {
    setIsEdit(true)
    setVisible(true)
    if (emap) {
      setId(emap.id)
      form.setFieldsValue({
        imgPath: emap.imgPath,
      })
      setUploadRst(emap.imgPath)
    }
  }
  const hasAddButton = useMemo(() => {
    if (params.type !== 'org' && !projectId) {
      return false
    }
    if (params.type === 'org' && !orgId) {
      return false
    }
    if (params.type === 'area' && !areaCode) {
      return false
    }
    if (params.type === 'floor' && !floorId) {
      return false
    }
    return true
  }, [areaCode, floorId, params.type, projectId, orgId])
  const typeName = useMemo(() => {
    return params.type === 'project'
      ? t('$项目$')
      : params.type === 'org'
      ? t('$机构$')
      : params.type === 'area'
      ? t('$区域$')
      : t('$楼层$')
  }, [params.type, t])

  const imagePath = useUserStore((state) => state.imagePath)

  return (
    <>
      <Layout type={params.type} onChange={onChange} onProject={onProject}>
        <NewTitle
          renderOperate={
            params.type === 'project' ? (
              <SelectWithCache
                options={projectOptions}
                initValue={true}
                allowClear={false}
                cacheKey="selectedCache_electronicMap"
                value={projectId}
                onChange={setProjectId}
              />
            ) : (
              <></>
            )
          }
        >
          {hasButton && (
            <ButtonSeries>
              <FullScreen el={document.getElementById('canvas')} onCheck={onFullScreen} />
              <Button type="primary" icon="edit" onClick={onEdit}>
                {t('$编辑$')}
              </Button>
            </ButtonSeries>
          )}
        </NewTitle>
        {!!emap?.imgPath ? (
          <Canvas imageUrl={emap.baseUrl + emap.imgPath} ref={canvas as any} />
        ) : (
          <div className={styles.container}>
            <Empty
              description={
                <div className={styles.empty_description}>
                  <p>
                    {t('$暂无$')}
                    {typeName}
                    {t('$地图信息$')}
                  </p>
                  {hasAddButton ? (
                    <Button icon="add" className={styles.add_button} onClick={onAdd}>
                      {t('$新增$')}
                      {typeName}
                      {t('$地图信息$')}
                    </Button>
                  ) : (
                    <p>
                      {t('$请选择具体$')}
                      {typeName}
                      {t('$添加地图信息$')}
                    </p>
                  )}
                </div>
              }
            />
          </div>
        )}
      </Layout>
      <Modal
        title={`${isEdit ? t('$编辑$') : t('$新增$')}${typeName}${t('$地图$')}`}
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={isEdit ? updateElectronicMap.loading : addElectronicMap.loading}
        width={540}
      >
        <Form
          form={form}
          onFinish={onFinish}
          className={styles.form}
          layout={{
            labelCol: {
              span: 6,
            },
            wrapperCol: {
              span: 15,
            },
          }}
        >
          {/* {params.type === '1' && (
            <Form.Item label="所属项目" name="projectId" rules={[{ required: true }]}>
              <Select options={projectOptions} />
            </Form.Item>
           )}
           {params.type !== '1' && (
            <Form.Item label="选择区域" name="areaCode" rules={[{ required: true }]}>
              <Select options={projectAreaOptions} />
            </Form.Item>
           )} */}
          <Form.Item
            label={`${typeName}${t('$地图$')}`}
            name="imgPath"
            rules={[
              {
                required: true,
              },
            ]}
            extra={t('$只能上传 .jpeg .jpg .png .svg 文件，且不超过20M$')}
          >
            <UploadFile
              maxCount={1}
              mintype={['jpeg', 'jpg', 'png', 'svg']}
              onChange={setUploadRst}
              uploadUrl={UPLOAD_EMAP_URL}
              maxSize={20 * 1024 * 1024}
              // compressor={0.4}
            />
          </Form.Item>
          {!!uploadRst && (
            <Form.Item label={<span />} colon={false}>
              <Image
                src={imagePath + uploadRst}
                preview={{
                  src: imagePath + uploadRst,
                }}
              />
            </Form.Item>
          )}
        </Form>
      </Modal>
    </>
  )
}
export default ElectronicMapMgr
