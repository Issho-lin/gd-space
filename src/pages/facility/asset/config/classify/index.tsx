/*
 * @Author: linqibin
 * @Date: 2023-06-06 09:09:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:24:21
 * @Description: 设备资产管理-基础配置-资产分类
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import AddClassify from './add'
import { _columns } from './const'
import SearchForm from './search'
import FormConfig from './form'
import { withImport } from '@/hoc'
import Main from '@/layouts/main'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const AssetClassifyConfig: React.FC = () => {
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const {
    loading,
    getAssetClassifyTree,
    assetClassifyTree,
    addAssetClassify,
    editAssetClassify,
    deleteAssetClassify,
  } = useAssetClassifyApi()

  // 查询表单对象
  const [searchForm] = Form.useForm()
  // 条件查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const fetchList = useCallback(() => {
    getAssetClassifyTree({
      ...filters,
    })
  }, [filters, getAssetClassifyTree])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  // 新增分类标记
  const [showAdd, setShowAdd] = useState(false)
  //   添加层级
  const [addLevel, setAddLevel] = useState<string>('sibling')
  // 当前分类层级
  const [level, setLevel] = useState<number>(1)
  // 新增表单对象
  const [addForm] = Form.useForm()
  //   编辑id
  const [id, setId] = useState<number>()
  // 当前操作表格行数据
  const [currentRow, setCurrentRow] = useState<(typeof assetClassifyTree)[0]>()
  // 父级分类属性
  const [parentAssetTag, setParentAssetTag] = useState(-1)
  // 是否拥有子集
  const [hasChildren, setHasChildren] = useState<boolean>(false)
  //   点击新增
  const onAdd = (_level: string, record: (typeof assetClassifyTree)[0]) => {
    console.log(_level, record)
    setAddLevel(_level)
    setShowAdd(true)
    setId(undefined)
    if (_level === 'children') {
      setLevel(record.level + 1)
      setParentAssetTag(record.assetTag)
    } else {
      setLevel(record.level)
      setParentAssetTag(record.parentAssetTag)
    }
    setCurrentRow(record)
    addForm.setFieldsValue({
      parentName: record.label,
    })
  }
  // 点击编辑
  const onEdit = (record: (typeof assetClassifyTree)[0]) => {
    console.log(record)
    setShowAdd(true)
    setAddLevel('sibling')
    setId(record.id)
    setCurrentRow(record)
    setLevel(record.level)
    setHasChildren(record.hasChild)
    setParentAssetTag(record.parentAssetTag)
    addForm.setFieldsValue({
      parentName: record.parentName,
      label: record.label,
      assetTag: record.assetTag,
      assetProperty: record.assetProperty,
      code: record.code,
    })
  }
  const [modal, contextHolder] = Modal.useModal()
  // 点击删除
  const onDelete = (record: (typeof assetClassifyTree)[0]) => {
    console.log(record)
    modal.confirm({
      title: `确定删除分类【${record.label}】`,
      centered: true,
      onOk: () => {
        deleteAssetClassify(
          {
            id: record.id,
            tenantId: record.tenantId,
          },
          updateFilters,
        )
      },
    })
  }

  // 表单配置标记
  const [showFormConfig, setShowFormConfig] = useState(false)
  // 点击表单配置
  const onFormConfig = (record: (typeof assetClassifyTree)[0]) => {
    console.log(record)
    setShowFormConfig(true)
    setId(record.id)
  }
  // 表格操作
  const onAction = (code: string, record: (typeof assetClassifyTree)[0]) => {
    switch (code) {
      case 'edit':
        onEdit(record)
        break
      case 'delete':
        onDelete(record)
        break
      case 'formConfig':
        onFormConfig(record)
        break
      default:
        break
    }
  }

  // 表格配置
  const [columns] = useColumn({
    _columns,
    actions: ['add', 'edit', 'delete', 'formConfig'],
    fixed: 'right',
    width: 220,
    onClick: onAction,
    renderCustom: {
      add: (record: (typeof assetClassifyTree)[0]) => {
        // 分类属性为品类没有子集
        if (record.assetTag === 2) {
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
      delete: (record: (typeof assetClassifyTree)[0]) => {
        if (record.isDefault === 0) {
          return null
        }
        // 设备资产分类默认”资产分类”可编辑，不可删除
        return <a>删除</a>
      },
      formConfig: (record: (typeof assetClassifyTree)[0]) => {
        // 第一层和最后一层
        if (record.level === 1 || !record.hasChild) {
          return <a>表单配置</a>
        }
        return null
      },
    },
  })

  const onFinish = (values: any) => {
    if (!currentRow) {
      return
    }
    if (values.id) {
      // 编辑
      editAssetClassify.run(
        {
          ...values,
          updateType: 1,
          tenantId: currentRow.tenantId,
          addLevel: undefined,
        },
        () => {
          updateFilters()
          setShowAdd(false)
        },
      )
      return
    }
    const params = {
      ...values,
      id: currentRow.id,
      tenantId: currentRow.tenantId,
      saveType: values.addLevel === 'sibling' ? 1 : 2,
      level: currentRow.level,
      parentId: currentRow.parentId,
      parentName: currentRow.parentName,
      addLevel: undefined,
    }
    addAssetClassify.run(params, () => {
      updateFilters()
      setShowAdd(false)
    })
  }

  const [expandedRowKeys, setExpandedRowKeys] = useState<number[]>([])
  // 是否全部展开
  const [isExpandAll, setIsExpandAll] = useState(true)

  const getAllKeys = useCallback(() => {
    const keys: number[] = []
    const getKeys = (data: typeof assetClassifyTree) => {
      data.forEach((item) => {
        keys.push(item.id)
        if (item.children) {
          getKeys(item.children)
        }
      })
    }
    getKeys(assetClassifyTree)
    return keys
  }, [assetClassifyTree])

  useEffect(() => {
    if (isExpandAll) {
      setExpandedRowKeys(getAllKeys())
    } else {
      setExpandedRowKeys([])
    }
  }, [assetClassifyTree, getAllKeys, isExpandAll])

  const onExpandAll = () => {
    setIsExpandAll((pre) => !pre)
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['import']}
            render={{
              import: <Import module="facilityAssetClassify" onSuccess={fetchList} />,
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={updateFilters} />
        <Button onClick={onExpandAll}>
          一键{`${expandedRowKeys.length > 0 ? '收起' : '展开'}`}
        </Button>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={assetClassifyTree}
        pagination={false}
        loading={loading}
        scrollY="calc(100vh - 300px)"
        expandable={{
          expandedRowKeys,
          onExpandedRowsChange: setExpandedRowKeys as any,
        }}
      />
      <AddClassify
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        addLevel={addLevel}
        level={level}
        form={addForm}
        id={id}
        onFinish={onFinish}
        parentAssetTag={parentAssetTag}
        hasChildren={hasChildren}
        confirmLoading={addAssetClassify.loading || editAssetClassify.loading}
      />
      <FormConfig
        visible={showFormConfig}
        onClose={() => setShowFormConfig(false)}
        classificationId={id}
      />
      {contextHolder}
    </Main>
  )
}
export default AssetClassifyConfig
