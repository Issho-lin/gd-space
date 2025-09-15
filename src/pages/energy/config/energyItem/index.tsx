import { FuncButton, NewTitle, Form, Table } from '@components'
import FilterForm from './filter'
import { useCallback, useEffect, useState, useContext, useMemo } from 'react'
import { useApi, useColumn, useTable } from '@hooks'
import { _column } from './const'
import { EnergyCfg } from '@/api/energy'
import { DefaultValuesContext } from '../index'
import Create from './create'
import type { FieldType } from './create'
import { useNavigate } from 'react-router-dom'
export enum Action {
  SIBLING = 'sibling',
  CHILDREN = 'children',
  CREATE = 'create',
}
export enum ModelTitle {
  SIBLING = '新增同级',
  CHILDREN = '新增下级',
  CREATE = '新增',
  EDIT = '编辑',
}
const EnergyItemCfg: React.FC = () => {
  const { projectId, projectName } = useContext(DefaultValuesContext)
  const navigate = useNavigate()

  const [filterForm] = Form.useForm()
  const { useEnergyItemCfgApi } = useApi('EnergyCfg')
  const {
    treeData,
    queryEnergyTreeDataApi,
    createEnergyTreeDataApi,
    updateEnergyTreeDataApi,
    deleteEnergyTreeDataApi,
  } = useEnergyItemCfgApi()
  const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([])

  const treeDataFilter = useMemo(() => {
    const fn = (arr: EnergyCfg.ResEnergyItem[], tree: any[] = []) => {
      for (let idx = 0; idx < arr.length; idx++) {
        if (arr[idx].hasChild) {
          tree.push({ ...arr[idx], children: fn(arr[idx].children ?? [], []) })
        } else {
          const handleNode = { ...arr[idx] }
          delete handleNode.children
          tree.push(handleNode)
        }
      }
      return tree
    }
    return fn(treeData)
  }, [treeData])

  const { updateFilters, filters } = useTable(filterForm)
  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
  }, [updateFilters])
  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])

  const [createForm] = Form.useForm()
  const [visible, setVisible] = useState<boolean>(false)
  const [editId, setEditId] = useState<number>()
  const [parentId, setParentId] = useState<number>()
  const [itemLevel, setItemLevel] = useState<number>(1)
  const [modelTitle, setModelTitle] = useState<ModelTitle>(ModelTitle.CREATE)
  const treeDataMap = useMemo(() => {
    const generator: (
      v: EnergyCfg.ResEnergyItem[],
      t: Map<any, any>,
    ) => Map<number, EnergyCfg.ResEnergyItem> = (data, cache) => {
      data.forEach((item) => {
        cache.set(item.id, item)
        if (item.hasChild) generator(item.children ?? [], cache)
      })
      return cache
    }
    return generator(treeData, new Map())
  }, [treeData])
  const onCancel = () => {
    setEditId(undefined)
    setItemLevel(1)
    setVisible(false)
    setParentId(undefined)
    createForm.resetFields()
  }
  const onFinish = useCallback(
    (values: FieldType) => {
      const onSuccess = () => {
        onCancel()
        updateFilters()
      }
      if (!projectId || !projectName) return
      if (modelTitle === ModelTitle.EDIT && editId) {
        const params = {
          id: editId,
          parentId: parentId,
          projectId,
          subItemLevel: values.subItemLevel,
          subItemTypeName: values.subItemTypeName,
        }
        updateEnergyTreeDataApi.run(params, onSuccess)
      } else {
        const params = { projectId, projectName, ...values, subItemLevel: itemLevel, parentId }
        createEnergyTreeDataApi.run(params, onSuccess)
      }
    },
    [itemLevel, parentId, modelTitle, editId, projectName, projectId],
  )

  const onAction = useCallback(
    (actionType: string, record: EnergyCfg.ResEnergyItem) => {
      if (actionType === 'edit') {
        setModelTitle(ModelTitle.EDIT)
        setEditId(record.id)
        createForm.setFieldValue('typeConfigId', record.typeConfigId)
        createForm.setFieldValue('subItemTypeName', record.subItemTypeName)
        createForm.setFieldValue('subItemTypeCode', record.subItemTypeCode)
        createForm.setFieldValue('subItemLevel', record.subItemLevel)
        if (record.subItemLevel !== 1 && record?.parentId !== null) {
          setParentId(record?.parentId)
          const parentItem = treeDataMap.get(record?.parentId)
          createForm.setFieldValue('parentName', parentItem?.subItemTypeName)
        }
        setVisible(true)
      }
      if (actionType === 'delete') {
        deleteEnergyTreeDataApi.run({ id: record.id }, updateFilters)
      }
      if (actionType === 'formConfig') {
        navigate(`/lighting/energyManage/config/form`, { state: { id: record.id, projectId } })
      }
    },
    [projectId],
  )
  const onCreate = (action: Action, record?: EnergyCfg.ResEnergyItem) => {
    if (action === Action.CREATE) {
      setModelTitle(ModelTitle.CREATE)
      setItemLevel(1)
      setVisible(true)
    }
    if (action === Action.CHILDREN && record) {
      createForm.setFieldValue('typeConfigId', record?.typeConfigId)
      createForm.setFieldValue('parentName', record?.subItemTypeName)
      setParentId(record?.id)
      setItemLevel(record?.subItemLevel + 1)
      setModelTitle(ModelTitle.CHILDREN)
      setVisible(true)
    }
    if (action === Action.SIBLING && record) {
      setItemLevel(record?.subItemLevel)
      createForm.setFieldValue('typeConfigId', record?.typeConfigId)
      if (record?.parentId !== null) {
        setParentId(record.parentId)
        const parentItem = treeDataMap.get(record?.parentId)
        createForm.setFieldValue('parentName', parentItem?.subItemTypeName)
      }
      setModelTitle(ModelTitle.SIBLING)
      setVisible(true)
    }
  }
  const [columns] = useColumn({
    showCount: 5,
    _columns: _column,
    actions: ['add', 'edit', 'formConfig', 'delete'],
    onClick: onAction,
    fixed: 'right',
    width: 320,
    renderCustom: {
      add: (record: EnergyCfg.ResEnergyItem) => {
        return [
          <a key={1} onClick={() => onCreate(Action.SIBLING, record)}>
            新增同级
          </a>,
          <a key={2} onClick={() => onCreate(Action.CHILDREN, record)}>
            新增下级
          </a>,
        ]
      },
    },
  })

  const fetchList = useCallback(() => {
    if (projectId === undefined) return
    queryEnergyTreeDataApi.run({
      searchParam: filters.searchParam ? filters.searchParam.trim() : undefined,
      typeConfigId: filters.typeConfigId,
      projectId,
    })
  }, [queryEnergyTreeDataApi.run, filters, projectId])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <NewTitle
        renderOperate={<FuncButton code={['add']} onClick={() => onCreate(Action.CREATE)} />}
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        loading={queryEnergyTreeDataApi.loading}
        dataSource={treeDataFilter}
        pagination={false}
        columns={columns}
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: setExpandedRowKeys as any,
          rowExpandable: (record) => record.hasChild,
        }}
      />
      <Create
        modelTitle={modelTitle}
        visible={visible}
        onCancel={onCancel}
        form={createForm}
        itemLevel={itemLevel}
        onFinish={onFinish}
        confirmLoading={
          createEnergyTreeDataApi.loading ||
          updateEnergyTreeDataApi.loading ||
          deleteEnergyTreeDataApi.loading
        }
      />
    </>
  )
}
export default EnergyItemCfg
