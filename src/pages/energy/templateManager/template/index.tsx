import { useApi } from '@/hooks'
import Main from '@/layouts/main'
import Operating from './operating'
import FilterForm from './filter'
import { Button, Row } from 'antd'
import styles from './index.module.less'
import ModelPage from '../../common/modelPage'
import CreateModel from './create/index'
import { FieldType } from './create/form'
import { EnergyGraph } from '@/api/energy'
import { useNavigate } from 'react-router-dom'
import { FuncButton, NewTitle, SelectWithCache, Form, Modal } from '@components'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'

const EnergyTemplate: React.FC = () => {
  const navigate = useNavigate()
  const [modal, contextHolder] = Modal.useModal()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useEnergyTemplateApi } = useApi('EnergyGraph')

  const {
    pageData,
    total,
    queryEnergyTemplatePage,
    createEnergyTemplateApi,
    copyEnergyTemplateApi,
    deleteEnergyTemplateApi,
    topEnergyTemplateApi,
  } = useEnergyTemplateApi()

  const [projectId, setProjectId] = useState<number>()
  const projectName = useMemo(() => {
    return projectOptions.find((v) => v.value === projectId)?.label
  }, [projectId, projectOptions])

  const [filterForm] = Form.useForm()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [filters, updateFilters] = useReducer(() => {
    const vals = filterForm.getFieldsValue()
    const params = {}
    for (const key in vals) {
      const tar = vals[key]
      if (typeof tar === 'string') {
        params[key] = tar.trim()
      } else {
        params[key] = tar
      }
    }
    return params
  }, {})

  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
  }, [filterForm])

  const fetchList = useCallback(() => {
    if (projectId !== undefined) {
      queryEnergyTemplatePage.run({ ...filters, ...page, templateStatus: 1, projectId })
    }
  }, [filters, projectId, page])

  const [visible, setVisible] = useState<boolean>(false)
  const onFinish = useCallback(
    (values: FieldType | number) => {
      const onSuccess = (id) =>
        navigate(`/lighting/energyManage/template/${id}`, { state: { projectId } })
      if (typeof values === 'number') {
        copyEnergyTemplateApi.run({ templateId: values }, onSuccess)
      } else {
        if (projectId && projectName) {
          const params = {
            ...values,
            projectId,
            projectName,
          }
          createEnergyTemplateApi.run(params, onSuccess)
        }
      }
    },
    [projectId, projectName],
  )

  const onEditGraph = useCallback(
    (item: EnergyGraph.ResGraphModelItem) => {
      navigate(`/lighting/energyManage/template/${item.id}`, { state: { projectId } })
    },
    [projectId],
  )
  const onPreview = useCallback(
    (item: EnergyGraph.ResGraphModelItem) => {
      navigate(`/lighting/energyManage/template/${item.id}`, {
        state: { projectId, isPreview: true },
      })
    },
    [projectId],
  )

  const onCopyModel = useCallback(
    (id: number, name: string) => {
      const params = { templateId: id }
      modal.confirm({
        title: `确定复制"${name}"以创建新模板吗？`,
        centered: true,
        onOk: () => {
          copyEnergyTemplateApi.run(params, (id) => {
            navigate(`/lighting/energyManage/template/${id}`, { state: { projectId } })
          })
        },
      })
    },
    [projectId],
  )
  const onDeleteGraph = (id: number, name: string) => {
    modal.confirm({
      title: `确定删除${name}吗,该操作不可撤销。`,
      centered: true,
      onOk: () => {
        deleteEnergyTemplateApi.run({ id }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
        })
      },
    })
  }
  const [operating, setOperating] = useState(false)
  const [operatingId, setOperatingId] = useState<number>()
  const onOperating = (id: number) => {
    setOperating(true)
    setOperatingId(id)
  }
  const goModelDraft = () => {
    navigate(`/lighting/energyManage/template/draft`, { state: { projectId } })
  }
  const onSetTop = (id: number, isTop: number) => {
    topEnergyTemplateApi.run({ id, isTop: 1 ^ isTop }, () => {
      setPage((p) => ({ ...p, pageNum: 1 }))
    })
  }

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Main>
      <Row justify="space-between">
        <SelectWithCache
          options={projectOptions}
          placeholder="请选择项目"
          style={{ width: 240 }}
          value={projectId}
          cacheKey="selectedCache_building_project"
          onChange={(v) => {
            setProjectId(v)
          }}
          initValue={true}
        />
        <FuncButton
          code={['config']}
          render={{
            config: <Button onClick={goModelDraft}>草稿箱</Button>,
          }}
        />
      </Row>
      <NewTitle>
        <FilterForm
          form={filterForm}
          onSearch={() => {
            updateFilters()
            setPage((p) => ({ ...p, pageNum: 1 }))
          }}
          onReset={onReset}
          projectId={projectId}
        />
      </NewTitle>
      <ModelPage
        loading={queryEnergyTemplatePage.loading}
        list={pageData}
        onAction={() => setVisible(true)}
        page={page}
        total={total}
        setPage={setPage}
        projectId={projectId}
        fieldMap={{ label: 'templateName' }}
        onPreview={onPreview}
        canSetTop={true}
        onSetTop={onSetTop}
        setAction={(item) => [
          <Button
            // className={styles['btn-text']}
            size="small"
            type="text"
            onClick={() => onEditGraph(item)}
          >
            编辑
          </Button>,
          <Button
            // className={styles['btn-text']}
            size="small"
            type="text"
            onClick={() => onCopyModel(item.id, item.templateName)}
          >
            复制
          </Button>,
          <Button
            // className={styles['btn-text']}
            size="small"
            type="text"
            onClick={() => onDeleteGraph(item.id, item.templateName)}
          >
            删除
          </Button>,
          <Button
            // className={styles['btn-text']}
            size="small"
            type="text"
            onClick={() => onOperating(item.id)}
          >
            操作记录
          </Button>,
        ]}
      />
      <CreateModel
        visible={visible}
        loading={createEnergyTemplateApi.loading}
        onFinish={onFinish}
        onCancel={() => setVisible(false)}
        projectId={projectId}
      />
      <Operating visible={operating} onClose={() => setOperating(false)} id={operatingId} />
      {contextHolder}
    </Main>
  )
}
export default EnergyTemplate
