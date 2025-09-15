import MainWithCard from '@/layouts/withCard'
import { Form, Modal, Back } from '@/components'
import FilterForm from './filter'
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

  const { useEnergyTemplateApi } = useApi('EnergyGraph')
  const { queryEnergyTemplatePage, pageData, total, deleteEnergyTemplateApi } =
    useEnergyTemplateApi()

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

  const onEditGraph = useCallback(
    (item: EnergyGraph.ResEnergyTemplatePageData) => {
      navigate(`/lighting/energyManage/template/${item.id}`, {
        state: { projectId: location.state.projectId },
      })
    },
    [location],
  )
  const onPreview = useCallback(
    (item: EnergyGraph.ResEnergyTemplatePageData) => {
      navigate(`/lighting/energyManage/template/${item.id}`, {
        state: { projectId: location.state.projectId, isPreview: true },
      })
    },
    [location],
  )

  const onDeleteGraph = (id: number, name: string) => {
    modal.confirm({
      title: `确定删除${name}吗。`,
      centered: true,
      onOk: () => {
        deleteEnergyTemplateApi.run({ id }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
        })
      },
    })
  }

  const fetchList = useCallback(() => {
    if (location.state.projectId !== undefined) {
      queryEnergyTemplatePage.run({
        ...filters,
        ...page,
        templateStatus: 0,
        projectId: location.state.projectId,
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
          fieldMap={{ label: 'templateName' }}
          loading={queryEnergyTemplatePage.loading}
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
              onClick={() => onDeleteGraph(item.id, item.templateName)}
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
