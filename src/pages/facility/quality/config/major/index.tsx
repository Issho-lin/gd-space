import { withImport } from '@/hoc'
import { Form, FuncButton, Button, NewTitle, Table, Modal } from '@/components'
import FilterForm from './filter'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import AddQuestion from './add'
import Main from '@/layouts/main'
const Import = withImport(<Button type="primary">导入</Button>)
const QualityConfigQuestion: React.FC = () => {
  const {
    QualityCfg: { useQualityMajorApi },
  } = useApi('Facility')
  const {
    loading,
    majorClassifyTree,
    getMajorClassifyTree,
    deleteMajorClassify,
    addMajorClassify,
    editMajorClassify,
    exportMajorClassify,
    importTemplateMajorClassify,
  } = useQualityMajorApi()
  const [filterForm] = Form.useForm()
  // 条件查询参数
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})
  // 搜索列表
  const fetchList = useCallback(() => {
    getMajorClassifyTree(filters)
  }, [filters, getMajorClassifyTree])

  const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([])
  // 导出
  const onExport = useCallback(() => {
    exportMajorClassify.run()
  }, [exportMajorClassify])
  // 下载模板
  const onDownloadTemplate = () => {
    importTemplateMajorClassify()
  }
  // 新增分类标记
  const [showAdd, setShowAdd] = useState(false)
  //   添加层级
  const [addLevel, setAddLevel] = useState<string>('sibling')
  // 当前分类层级
  const [level, setLevel] = useState<number>(1)
  //   编辑id
  const [id, setId] = useState<number>()
  const [parent, setParent] = useState<{ parentId: number | null; parentName: string | null }>()
  // 新增表单对象
  const [addForm] = Form.useForm()
  // 点击新增
  const onAdd = (_level: string, record: (typeof majorClassifyTree)[0]) => {
    setShowAdd(true)
    setAddLevel(_level)
    setId(undefined)
    if (_level === 'children') {
      // 子集
      setParent({ parentName: record.classificationName, parentId: record.id })
      setLevel(record.level + 1)
    } else {
      // 同级
      // if (record.level !== 1)
      setParent({
        parentName: record.level === 1 ? null : record.parentName,
        parentId: record.level === 1 ? 0 : record.parentId,
      })
      setLevel(record.level)
    }
    addForm.setFieldsValue({
      parentName: record.classificationName,
    })
  }
  // 点击编辑
  const onEdit = (record: (typeof majorClassifyTree)[0]) => {
    setShowAdd(true)
    setAddLevel('sibling')
    setId(record.id)
    addForm.setFieldsValue({
      classificationName: record.classificationName,
      code: record.code,
    })
  }
  const [modal, contextHolder] = Modal.useModal()
  // 点击删除
  const onDelete = (record: (typeof majorClassifyTree)[0]) => {
    modal.confirm({
      title: '是否确定删除此专业类别?',
      centered: true,
      onOk: () => {
        deleteMajorClassify({ id: record.id }, updateFilters)
      },
    })
  }
  // 表格操作
  const onAction = (code: string, record: (typeof majorClassifyTree)[0]) => {
    switch (code) {
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      default:
        break
    }
  }
  // 表格配置
  const [columns] = useColumn({
    _columns: [
      {
        key: 'classificationName',
        title: '专业类别',
      },
    ],
    actions: ['add', 'edit', 'delete'],
    fixed: 'right',
    width: 220,
    onClick: onAction,
    renderCustom: {
      add: (record: (typeof majorClassifyTree)[0]) => {
        // level 3级 无法再继续向下添加子问题
        if (record.level === 3) {
          return <a onClick={() => onAdd('sibling', record)}>新增同级</a>
        }
        return [
          <a key={1} onClick={() => onAdd('sibling', record)}>
            新增同级
          </a>,
          <a key={2} onClick={() => onAdd('children', record)}>
            新增下级
          </a>,
        ]
      },
      delete: (record: (typeof majorClassifyTree)[0]) => {
        // 默认列 不允许进行删除
        if (record.isDefault === 0) {
          return null
        }
        return <a>删除</a>
      },
    },
  })
  const onFinish = (values: any) => {
    if (values.id) {
      editMajorClassify.run(values, () => {
        updateFilters()
        setShowAdd(false)
        addForm.resetFields()
      })
    } else {
      const params = {
        ...values,
        level,
        ...parent,
      }
      addMajorClassify.run(params, () => {
        updateFilters()
        setShowAdd(false)
        setParent({ parentId: null, parentName: null })
        addForm.resetFields()
      })
    }
  }
  useEffect(() => {
    fetchList()
  }, [fetchList])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={2}
            code={['import', 'export']}
            render={{
              import: (
                <Import
                  module={'facilityQualityConfigMajor'}
                  icon="import"
                  onDownload={onDownloadTemplate}
                  onSuccess={updateFilters}
                />
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  loading={exportMajorClassify.loading}
                  onClick={onExport}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={updateFilters} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={majorClassifyTree}
        pagination={false}
        loading={loading}
        scrollY="calc(100vh - 300px)"
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: setExpandedRowKeys as any,
        }}
      />
      <AddQuestion
        form={addForm}
        visible={showAdd}
        addLevel={addLevel}
        id={id}
        onCancel={() => {
          setShowAdd(false)
          addForm.resetFields()
        }}
        onFinish={onFinish}
        confirmLoading={addMajorClassify.loading || editMajorClassify.loading}
      />
      {contextHolder}
    </Main>
  )
}
export default QualityConfigQuestion
