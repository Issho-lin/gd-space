import { Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Rate } from 'antd'
import { useEffect, useState } from 'react'
import AddBrand from './add'
import type { AssetBrand } from '@/api/facility'
import Main from '@/layouts/main'

const AssetBrandConfig: React.FC = () => {
  const {
    AssetBrand: { useAssetBrandApi },
  } = useApi('Facility')
  const { addOrUpdateAssetBrand, queryAssetBrandPage, deleteAssetBrand, total, assetBrandPages, loading } =
    useAssetBrandApi()

  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    queryAssetBrandPage(page)
  }, [page, queryAssetBrandPage])

  // 新增标记
  const [showAdd, setShowAdd] = useState(false)
  // 新增表单对象
  const [addForm] = Form.useForm()
  //   编辑对象id
  const [id, setId] = useState<number>()

  //   点击新增
  const onAdd = () => {
    setShowAdd(true)
    setId(undefined)
  }
  //   点击编辑
  const onEdit = (record: any) => {
    console.log(record)
    setShowAdd(true)
    setId(record.id)
    addForm.setFieldsValue({
      brandName: record.brandName,
      brandGrade: record.brandGrade,
    })
  }
  //   点击删除
  const onDelete = (record: typeof assetBrandPages[0]) => {
    console.log(record)
    deleteAssetBrand(
      {
        id: record.id,
      },
      () => {
        if (page.pageNum > 1 && assetBrandPages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    )
  }
  //   表格动作
  const onAction = (type: string, record: any) => {
    console.log(type, record)
    switch (type) {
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
  //   表格配置
  const [columns] = useColumn({
    _columns: [
      {
        key: 'brandName',
        title: '品牌名称',
        ellipsis: true,
      },
      {
        key: 'brandGrade',
        title: '品牌评级',
        ellipsis: true,
        render: (v: number) => {
          return <Rate value={v} disabled />
        },
      },
    ],
    fixed: 'right',
    width: 140,
    actions: ['edit', 'delete'],
    onClick: onAction,
  })

  const onFinish = (values: AssetBrand.ReqAddOrUpdateAssetBrand) => {
    addOrUpdateAssetBrand.run(values, () => {
      setShowAdd(false)
      if (values.id) {
        // 编辑
        setPage((p) => ({ ...p }))
      } else {
        // 新增
        setPage((p) => ({ ...p, pageNum: 1 }))
      }
    })
  }
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />} />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={assetBrandPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <AddBrand
        id={id}
        form={addForm}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
        confirmLoading={addOrUpdateAssetBrand.loading}
      />
    </Main>
  )
}
export default AssetBrandConfig
