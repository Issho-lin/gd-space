import { Button, Form, Modal } from '@components'
import GraphPage from '../../../common/modelPage'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import { Empty, Input, message, Row } from 'antd'
import { EnergyGraph } from '@/api/energy'
interface IP {
  visible: boolean
  projectId?: number
  energyTypeId?: number
  onCancel?: VoidFunction
  onFinish?: (v: number) => void
  getContainer: () => HTMLElement
}
const FromModel: React.FC<IP> = ({
  visible,
  onCancel,
  projectId,
  onFinish,
  energyTypeId,
  getContainer,
}) => {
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
    queryEnergyTemplatePage.run({ ...filters, projectId, ...page, energyTypeId, templateStatus: 1 })
  }, [filters, projectId, page, energyTypeId])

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
      getContainer={getContainer}
    >
      <Row justify={'end'} style={{ marginBottom: '20px' }}>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchKey">
            <Input placeholder="请输入模板名称" style={{ width: 220 }} autoComplete="off" />
          </Form.Item>

          <Button type="primary" icon="search" onClick={updateFilters}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </Form>
      </Row>
      {pageData.length ? (
        <GraphPage
          spanNum={6}
          selectedId={selectedId}
          loading={queryEnergyTemplatePage.loading}
          list={pageData}
          fieldMap={{ label: 'templateName' }}
          canCreate={false}
          canPreview={false}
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
