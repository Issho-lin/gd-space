import { Form, Modal } from '@components'
import GraphPage from '../../../common/modelPage'
import FilterForm from '../filter'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import { Empty, message, Row } from 'antd'
import { EnergyGraph } from '@/api/energy'
interface IP {
  visible: boolean
  loading: boolean
  projectId?: number
  onCancel?: VoidFunction
  onFinish?: (v: number) => void
}
const FromModel: React.FC<IP> = ({ visible, loading, onCancel, projectId, onFinish }) => {
  const [messageApi, contextHolder] = message.useMessage()

  const { useEnergyTemplateApi } = useApi('EnergyGraph')
  const { queryEnergyTemplatePage, pageData, total } = useEnergyTemplateApi()

  const [filterForm] = Form.useForm()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 4 })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
  }, [filterForm])

  const fetchList = useCallback(() => {
    queryEnergyTemplatePage.run({ ...filters, ...page, templateStatus: 1, projectId })
  }, [filters, page, projectId])

  const [selectedId, setSelectedId] = useState<number>()

  useEffect(() => {
    fetchList()
  }, [fetchList])
  const onSelected = (item: EnergyGraph.ResGraphModelItem) => {
    setSelectedId(item.id)
  }
  const onConfirm = useCallback(() => {
    if (selectedId) {
      onFinish?.(selectedId)
    } else {
      messageApi.open({
        type: 'error',
        content: '请选择模板',
      })
    }
  }, [onFinish, selectedId])
  return (
    <Modal
      title="选择模板创建"
      open={visible}
      onOk={onConfirm}
      width={800}
      onCancel={onCancel}
      confirmLoading={loading}
    >
      <Row justify={'end'} style={{ marginBottom: '20px' }}>
        <FilterForm
          form={filterForm}
          onSearch={() => {
            updateFilters()
            setPage((p) => ({ ...p, pageNum: 1 }))
          }}
          onReset={onReset}
          projectId={projectId}
        />
      </Row>
      {pageData.length ? (
        <GraphPage
          spanNum={6}
          selectedId={selectedId}
          fieldMap={{ label: 'templateName' }}
          loading={queryEnergyTemplatePage.loading}
          canPreview={false}
          list={pageData}
          canCreate={false}
          page={page}
          total={total}
          setPage={setPage}
          showSizeChanger={false}
          onClick={onSelected}
        />
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
      )}
      {contextHolder}
    </Modal>
  )
}
export default FromModel
