import MainWithCard from '@/layouts/withCard'
import { Form, Modal, Back } from '@/components'
import FilterForm, { filterIP } from './filter'
import ModelPage from '../../common/modelPage'

import styles from './draft.module.less'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useApi } from '@hooks'
import { Button, Empty } from 'antd'
import { DeleteOutlined, FormOutlined } from '@ant-design/icons'
import { EnergyGraph } from '@/api/energy'
const EnergyModelDraft: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const [modal, contextHolder] = Modal.useModal()

  const { useEnergyModelApi } = useApi('EnergyGraph')
  const { queryEnergyModelPageDataApi, pageData, total, deleteEnergyModelApi } = useEnergyModelApi()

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

  const onEditGraph = useCallback(
    (item: EnergyGraph.ResGraphModelItem) => {
      navigate(`/lighting/energyManage/model/${item.id}`, {
        state: { projectId: location.state.projectId },
      })
    },
    [location],
  )
  const onPreview = useCallback(
    (item: EnergyGraph.ResEnergyTemplatePageData) => {
      navigate(`/lighting/energyManage/model/${item.id}`, {
        state: { projectId: location.state.projectId, isPreview: true },
      })
    },
    [location],
  )
  const onDeleteGraph = (id: number, name: string) => {
    const params = { modelId: id }
    modal.confirm({
      title: `确定删除${name}吗。`,
      centered: true,
      onOk: () => {
        deleteEnergyModelApi.run(params, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
        })
      },
    })
  }

  const fetchList = useCallback(() => {
    if (location.state.projectId !== undefined) {
      queryEnergyModelPageDataApi.run({
        ...filters,
        projectId: location.state.projectId,
        ...page,
        modelStatus: 0,
      })
    }
  }, [filters, location, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="草稿箱" />
          <FilterForm
            form={filterForm}
            onSearch={() => {
              updateFilters()
              setPage((p) => ({ ...p, pageNum: 1 }))
            }}
            onReset={onReset}
            projectId={location.state.projectId}
          />
        </div>
      }
      mainClassName={styles.main}
    >
      {pageData.length ? (
        <ModelPage
          loading={queryEnergyModelPageDataApi.loading}
          list={pageData}
          page={page}
          total={total}
          setPage={setPage}
          canCreate={false}
          onPreview={onPreview}
          setAction={(item) => [
            <Button
              size="small"
              type="text"
              icon={<FormOutlined />}
              onClick={() => onEditGraph(item)}
            >
              编辑
            </Button>,

            <Button
              size="small"
              type="text"
              icon={<DeleteOutlined />}
              onClick={() => onDeleteGraph(item.id, item.modelName)}
            >
              删除
            </Button>,
          ]}
        />
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ marginTop: 200 }} />
      )}
      {contextHolder}
    </MainWithCard>
  )
}
export default EnergyModelDraft
