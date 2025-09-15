import SearchForm from './search'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { Image } from 'antd'
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
import { stdColumns } from '../const'
import CreateForm from './create'
import Detail from './detail'
import type { MaintenanceStandard } from '@/api/facility'
import type { AssetClassify } from '@/api/facility'

interface IProps {
  assetTree: AssetClassifyAssetTree[]
  projectOptions: OptionsType[]
}
const MaintenanceStd: React.FC<IProps> = ({ assetTree, projectOptions }) => {
  const [filterForm] = Form.useForm()
  const [createForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [imagePath, setImagePath] = useState<string>('')
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<MaintenanceStandard.ResMaintenanceStdPages>()
  const [num, setNum] = useState<number>(0)
  const [id, setId] = useState<number>()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()
  const {
    MaintenanceStandard: { useMaintenanceStdApi },
  } = useApi('Facility')
  const {
    total,
    stdPages,
    loading,
    fetchMaintenanceStdPages,
    dispathcDeleteMaintenanceStd,
    dispatchCreateOrUpdateMaintenanceStd,
  } = useMaintenanceStdApi()

  const fetchList = useCallback(async () => {
    filters.assetClassificationId =
      filters.assetClassificationId?.[filters.assetClassificationId.length - 1]
    return await fetchMaintenanceStdPages({
      ...page,
      ...filters,
    })
  }, [fetchMaintenanceStdPages, filters, page])

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onCreate = () => {
    setNum(1)
    createForm.resetFields()
    setShowModal(true)
  }
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  const onFinish = useCallback(
    (values: any) => {
      const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
      const params = {
        ...values,
        id,
        projectName,
        assetClassificationId:
          values.assetClassificationId?.[values.assetClassificationId.length - 1],
        assetClassification: JSON.stringify(values.assetClassificationId ?? []),
        images: JSON.stringify(values.images ?? []),
      }
      dispatchCreateOrUpdateMaintenanceStd.run(params, () => {
        fetchList()
        setShowModal(false)
        createForm.resetFields()
      })
    },
    [createForm, dispatchCreateOrUpdateMaintenanceStd, fetchList, id, projectOptions],
  )
  const [columns] = useColumn({
    _columns: [
      ...stdColumns,
      {
        key: 'images',
        title: '图片',
        ellipsis: true,
        render: (source: string, record: MaintenanceStandard.ResMaintenanceStdPages) => {
          if (!source) return null
          const imagesUrl = JSON.parse(source) as string[]
          if (!imagesUrl.length) return null
          return (
            <Image.PreviewGroup>
              {imagesUrl.map((url) => (
                <Image width={80} key={url} src={record.imagePath + url} />
              ))}
            </Image.PreviewGroup>
          )
        },
      },
    ],
    actions: ['detail', 'edit', 'delete'],
    onClick: (action: string, record: MaintenanceStandard.ResMaintenanceStdPages) => {
      if (action === 'edit') {
        setNum(2)
        setImagePath(record.imagePath)
        setId(record.id)
        createForm.setFieldsValue({
          ...record,
          assetClassificationId: JSON.parse(record.assetClassification),
          images: record?.images ? JSON.parse(record?.images ?? '[]') : '',
        })
        setShowModal(true)
      }
      if (action === 'detail') {
        const assetClassification: string[] = []
        const keys = JSON.parse(record?.assetClassification ?? [])
        function getName(dataTree: AssetClassify.ResAssetClassifyTree[], arr: any[], idx: number) {
          const _id = keys[idx]
          const target = dataTree.find((item) => item.id === _id)
          arr.splice(idx, 1, target?.title)
          if (target?.hasChild) getName(target.children as any, arr, idx + 1)
        }
        getName(assetClassifyTree, assetClassification, 0)
        const projectName = projectOptions.find((item) => item.value === record.projectId)?.label
        setDetailData({
          ...record,
          images: record?.images
            ? JSON.parse(record.images).map((item: string) => `${record.imagePath + item}`)
            : null,
          // @ts-ignore
          assetClassification,
          // @ts-ignore
          projectName,
        })
        setDetailVisible(true)
      }
      if (action === 'delete') {
        dispathcDeleteMaintenanceStd({ id: record.id }, updateFilters)
      }
    },
    width: 180,
    fixed: 'right',
  })
  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onCreate}>
                  新增
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm
          form={filterForm}
          onSearch={onSearch}
          assetClassifyTree={assetTree}
          placeholder="请输入标准详情"
        />
      </NewTitle>
      <CreateForm
        form={createForm}
        imagePath={imagePath}
        num={num}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        assetTree={assetTree}
        onClose={() => {
          setShowModal(false)
          createForm.resetFields()
        }}
        confirmLoading={dispatchCreateOrUpdateMaintenanceStd.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
      <Table
        order
        rowKey={'id'}
        columns={columns}
        dataSource={stdPages}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
    </>
  )
}
export default MaintenanceStd
