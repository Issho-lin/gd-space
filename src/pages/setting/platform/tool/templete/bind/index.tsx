import { Button, FuncButton, NewTitle, Table, Drawer, Message, Icon } from '@components'
import { useApi, useColumn, useTable } from '@hooks'
import { Form } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import FilterForm from './filter'
import { _columns } from './const'
import AddModel from './add'
import modal from 'antd/es/modal'

const Bind: React.FC<{
  visible: boolean
  onClose?: () => void
  id?: number
}> = ({ visible, id, onClose }) => {
  const { useTemplateVariableAPi } = useApi('Tool')
  const {
    total,
    templateVariableList,
    fetchTemplateVariableList,
    dispatchAddOrUpdateTemplateVariableList,
    dispatchDeleteTemplateVariableList,
  } = useTemplateVariableAPi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const fetchList = useCallback(() => {
    if (!id) return
    fetchTemplateVariableList({
      ...page,
      ...filters,
      templateId: id,
    })
  }, [fetchTemplateVariableList, filters, id, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [setPage, updateFilters])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<number>()

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onAdd = useCallback(() => {
    setShowAdd(true)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      if (!!values.id) {
        //编辑
        dispatchAddOrUpdateTemplateVariableList({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        dispatchAddOrUpdateTemplateVariableList({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [dispatchAddOrUpdateTemplateVariableList, onCancel, setPage],
  )

  const onDelete = (ids: any[]) => {
    dispatchDeleteTemplateVariableList({ ids: ids }, () => {
      if (templateVariableList.length === 1 && page.pageNum > 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    })
  }
  const handleActions = (type: string, record: any) => {
    if (type === 'edit') {
      setShowAdd(true)
      setEditId(record.id)
      addForm?.setFieldsValue({
        ...record,
        productCategory: [record.categoryId, record.subCategoryId],
      })
    }

    if (type === 'delete') {
      onDelete([record.id])
    }

    if (type === 'copy') {
      setShowAdd(true)
      setEditId(undefined)
      addForm?.setFieldsValue({
        ...record,
        productCategory: [record.categoryId, record.subCategoryId],
      })
    }
  }

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const handlebatchDelete = useCallback(() => {
    if (!selectedRowKeys.length) {
      return Message.info('请先选择要删除的设备', 3)
    }
    const { destroy } = modal.confirm({
      title: '确认删除吗？',
      okText: '确认',
      cancelText: '取消',
      centered: true,
      closeIcon: (
        <Icon
          name="close"
          onClick={(e) => {
            e.stopPropagation()
            destroy()
          }}
        />
      ),
      onOk: () => {
        onDelete(selectedRowKeys as number[])
      },
    })
  }, [onDelete, selectedRowKeys])

  const [columns] = useColumn({
    _columns,
    actions: ['edit', 'delete', 'copy'],
    onClick: handleActions,
    fixed: 'right',
  })

  return (
    <Drawer width={1068} title="绑定点位" onClose={onClose} open={visible}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'batchHandle']}
            onClick={onAdd}
            render={{
              batchHandle: (
                <Button
                  disabled={!selectedRowKeys.length}
                  icon="delete"
                  onClick={() => handlebatchDelete()}
                >
                  批量删除
                </Button>
              ),
              add: (
                <Button icon="add" onClick={onAdd}>
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={templateVariableList}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        scrollX="max-content"
        loading={false}
        rowSelection={{
          onChange: onSelectChange,
          selectedRowKeys,
        }}
      />
      <AddModel
        onFinish={onFinish}
        form={addForm}
        onOk={() => {
          addForm.submit()
        }}
        onCancel={onCancel}
        showModal={showAdd}
        id={editId}
        templateId={id}
      />
    </Drawer>
  )
}

export default Bind
