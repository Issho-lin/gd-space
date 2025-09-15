import { Button, FuncButton, Table, Drawer } from '@components'
import { useApi, useColumn } from '@hooks'
import { Form } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { _columns } from './const'
import AddModel from './add'
import styles from './index.module.less'
import { useUserStore } from '@store/user'

const Config: React.FC<{
  visible: boolean
  onClose?: () => void
  isCs: boolean
  featchCaseList?: () => void
}> = ({ visible, onClose, isCs, featchCaseList }) => {
  const imagePath = useUserStore((state) => state.imagePath)

  const { useBsCaseApi, useCsCaseApi } = useApi('CaseCenterBy3D')
  const {
    bsCaseList,
    fetchListBsCase,
    dispatchAddBsCase,
    dispatchUpdateBsCase,
    dispatchDelBsCase,
  } = useBsCaseApi()

  const {
    csCaseList,
    fetchListCsCase,
    dispatchAddCsCase,
    dispatchUpdateCsCase,
    dispatchDelCsCase,
  } = useCsCaseApi()

  useEffect(() => {
    if (visible && !isCs) {
      fetchListBsCase({ caseType: undefined })
    }
  }, [fetchListBsCase, isCs, visible])

  useEffect(() => {
    if (visible && !!isCs) {
      fetchListCsCase({ caseType: undefined })
    }
  }, [fetchListCsCase, isCs, visible])

  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<number>()
  const [isView, setIsView] = useState(false)

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
    setEditId(undefined)
    setIsView(false)
  }, [addForm])

  const onAdd = useCallback(() => {
    setShowAdd(true)
    addForm.resetFields()
    setEditId(undefined)
    setIsView(false)
  }, [addForm])

  const onFinishUpdata = useCallback(
    (type) => {
      if (type === 'cs') {
        fetchListCsCase({ caseType: undefined })
      } else {
        fetchListBsCase({ caseType: undefined })
      }

      onCancel()
      featchCaseList?.()
    },
    [featchCaseList, fetchListBsCase, fetchListCsCase, onCancel],
  )

  const onFinish = useCallback(
    (values) => {
      if (isCs) {
        if (!!values.id) {
          dispatchUpdateCsCase({ ...values }, () => {
            onFinishUpdata('cs')
          })
        } else {
          dispatchAddCsCase({ ...values }, () => {
            onFinishUpdata('cs')
          })
        }
      } else {
        if (!!values.id) {
          dispatchUpdateBsCase({ ...values }, () => {
            onFinishUpdata('bs')
          })
        } else {
          dispatchAddBsCase({ ...values }, () => {
            onFinishUpdata('bs')
          })
        }
      }
    },
    [
      dispatchAddBsCase,
      dispatchAddCsCase,
      dispatchUpdateBsCase,
      dispatchUpdateCsCase,
      isCs,
      onFinishUpdata,
    ],
  )

  const onDelete = (delId: number) => {
    if (isCs) {
      dispatchDelCsCase({ id: delId }, () => {
        fetchListCsCase({ caseType: undefined })
        featchCaseList?.()
      })
    } else {
      dispatchDelBsCase({ id: delId }, () => {
        fetchListBsCase({ caseType: undefined })
        featchCaseList?.()
      })
    }
  }
  const handleActions = (type: string, record: any) => {
    if (type === 'edit') {
      setShowAdd(true)
      setEditId(record.id)
      setIsView(false)
      addForm?.setFieldsValue({
        ...record,
        productCategory: [record.categoryId, record.subCategoryId],
        thumbnailUrl: [record.thumbnailUrl],
      })
    }

    if (type === 'delete') {
      onDelete(record.id)
    }

    if (type === 'detail') {
      setShowAdd(true)
      setEditId(record.id)
      setIsView(true)
      addForm?.setFieldsValue({
        ...record,
        productCategory: [record.categoryId, record.subCategoryId],
      })
    }
  }

  const [columns] = useColumn({
    _columns: _columns(imagePath),
    actions: ['detail', 'edit', 'delete'],
    onClick: handleActions,
    fixed: 'right',
  })

  return (
    <Drawer
      width={1068}
      title={isCs ? '3D推流案例配置' : '3DBS案例配置'}
      onClose={onClose}
      open={visible}
    >
      <div className={styles.addBth}>
        <FuncButton
          code={['add']}
          onClick={onAdd}
          render={{
            add: (
              <Button icon="add" onClick={onAdd}>
                添加案例
              </Button>
            ),
          }}
        />
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={isCs ? csCaseList : bsCaseList}
        scrollX="max-content"
        loading={false}
        order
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
        isView={isView}
      />
    </Drawer>
  )
}

export default Config
