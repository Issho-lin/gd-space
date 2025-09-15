import { useApi } from '@/hooks'
import Main from '@/layouts/main'
import Operating from './operating'
import type { filterIP } from './filter'
import FilterForm from './filter'
import { Button, Row } from 'antd'
import ModelPage from '../../common/modelPage'
import CreateModel from './create/index'
import type { FieldType } from './create/form'
import type { EnergyGraph } from '@/api/energy'
import { useNavigate } from 'react-router-dom'
import { FuncButton, NewTitle, SelectWithCache, Form, Modal } from '@components'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { CopyOutlined, DeleteOutlined, FormOutlined } from '@ant-design/icons'

const EnergyModel: React.FC = () => {
  const navigate = useNavigate()
  const [modal, contextHolder] = Modal.useModal()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const { useEnergyModelApi } = useApi('EnergyGraph')
  const {
    queryEnergyModelPageDataApi,
    pageData,
    total,
    createEnergyModelApi,
    deleteEnergyModelApi,
    copyEnergyModelApi,
    changeEnergyModelTopApi,
    copyEnergyModelByTemplateApi,
  } = useEnergyModelApi()

  const [projectId, setProjectId] = useState<number>()
  const projectName = useMemo(() => {
    return projectOptions.find((v) => v.value === projectId)?.label
  }, [projectId, projectOptions])

  const funcBtnAction = useCallback(
    (type: string) => {
      if (type === 'editGroup') {
        navigate('/lighting/energyManage/model/grouping', { state: { projectId } })
      }
      if (type === 'auth') {
        navigate('/lighting/energyManage/model/authorize', { state: { projectId } })
      }
    },
    [navigate, projectId],
  )

  const [filterForm] = Form.useForm()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [filters, updateFilters] = useReducer(() => {
    const vals: filterIP = filterForm.getFieldsValue()
    const params: filterIP = {}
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
      queryEnergyModelPageDataApi.run({ ...filters, projectId, ...page, modelStatus: 1 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, projectId, page])

  const [visible, setVisible] = useState<boolean>(false)
  const onFinish = useCallback(
    (values: FieldType | number) => {
      const onSuccess = (id) =>
        navigate(`/lighting/energyManage/model/${id}`, { state: { projectId, isFirst: true } })
      if (typeof values === 'number') {
        copyEnergyModelByTemplateApi.run({ templateId: values }, onSuccess)
      } else {
        if (projectId && projectName) {
          const params = {
            ...values,
            projectId,
            projectName,
          }
          createEnergyModelApi.run(params, onSuccess)
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projectId, projectName],
  )

  const onEditGraph = useCallback(
    (item: EnergyGraph.ResGraphModelItem) => {
      modal.confirm({
        title: '修改已发布的能耗模型，仅影响次日后的模型能耗数据。',
        centered: true,
        onOk: () => {
          navigate(`/lighting/energyManage/model/${item.id}`, {
            state: { projectId, isFirst: false },
          })
        },
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projectId],
  )
  const onPreview = useCallback(
    (item: EnergyGraph.ResGraphModelItem) => {
      navigate(`/lighting/energyManage/model/${item.id}`, {
        state: { projectId, isPreview: true },
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [projectId],
  )

  const onCopyModel = (id: number, name: string) => {
    const params = { modelId: id }
    modal.confirm({
      title: `确定复制"${name}"以创建新模型吗？`,
      centered: true,
      onOk: () => {
        copyEnergyModelApi.run(params, (v) => {
          navigate(`/lighting/energyManage/model/${v}`, { state: { projectId, isFirst: true } })
        })
      },
    })
  }
  const onDeleteGraph = (id: number, name: string) => {
    const params = { modelId: id }
    modal.confirm({
      title: `确定删除${name}吗,该操作不可撤销。`,
      centered: true,
      onOk: () => {
        deleteEnergyModelApi.run(params, () => {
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
    navigate('/lighting/energyManage/model/draft', { state: { projectId } })
  }
  const onSetTop = (id: number, isTop: number) => {
    changeEnergyModelTopApi.run({ modelId: id, isTop: 1 ^ isTop }, () => {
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
      <NewTitle renderOperate={<FuncButton onClick={funcBtnAction} code={['editGroup', 'auth']} />}>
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
        loading={queryEnergyModelPageDataApi.loading}
        list={pageData}
        onAction={() => setVisible(true)}
        page={page}
        total={total}
        setPage={setPage}
        projectId={projectId}
        onPreview={onPreview}
        text={'新建模型'}
        canSetTop={true}
        onSetTop={onSetTop}
        setAction={(item) => [
          <Button
            key="edit"
            size="small"
            type="text"
            icon={<FormOutlined />}
            onClick={() => onEditGraph(item)}
          >
            编辑
          </Button>,
          <Button
            key="copy"
            size="small"
            type="text"
            icon={<CopyOutlined />}
            onClick={() => onCopyModel(item.id, item.modelName)}
          >
            复制
          </Button>,
          <Button
            key="delete"
            size="small"
            type="text"
            icon={<DeleteOutlined />}
            onClick={() => onDeleteGraph(item.id, item.modelName)}
          >
            删除
          </Button>,
          <Button key="record" size="small" type="text" onClick={() => onOperating(item.id)}>
            操作记录
          </Button>,
        ]}
      />
      <CreateModel
        visible={visible}
        loading={createEnergyModelApi.loading}
        onFinish={onFinish}
        onCancel={() => setVisible(false)}
        projectId={projectId}
      />
      <Operating visible={operating} onClose={() => setOperating(false)} id={operatingId} />
      {contextHolder}
    </Main>
  )
}
export default EnergyModel
