import { useParams } from 'react-router-dom'
import { useApi, useColumn, useLocation, useTable } from '@/hooks'
import styles from './bind.module.less'
import MainWithCard from '@/layouts/withCard'
import { Back, Form, FuncButton, NewTitle, Table } from '@components'
import FilterForm from './filter'
import { useCallback, useEffect, useState } from 'react'
import { deviceBindColumns } from './const'
import CraeteBindForm from './create'
import { useTranslation } from 'react-i18next'
const DeviceBind: React.FC = () => {
  const { t } = useTranslation('open')
  const params = useParams<{
    id: string
  }>()
  const { query } = useLocation()
  useEffect(() => {
    console.log({
      query,
    })
  }, [query])
  const { useBindDeviceApi } = useApi('DeviceManage')
  const {
    queryBindDevicePageApi,
    loading,
    deviceTotal,
    devicePages,
    delBindDeviceApi,
    createBindDeviceApi,
    createLoading,
  } = useBindDeviceApi()
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterForm])
  const handleDelete = useCallback(
    (record: (typeof devicePages)[0]) => {
      delBindDeviceApi(
        {
          id: record.id,
        },
        onReset,
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onReset],
  )
  const handleAction = useCallback(
    (type: string, record: (typeof devicePages)[0]) => {
      switch (type) {
        case 'delete':
          handleDelete(record)
          break
        default:
          break
      }
    },
    [handleDelete],
  )
  const [columns] = useColumn({
    _columns: deviceBindColumns,
    actions: ['delete'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })
  const fetch = useCallback(() => {
    if (!params.id) return
    queryBindDevicePageApi({
      ...page,
      deviceId: params.id,
      deviceName: filters.deviceName,
      categoryId: filters.productId?.[0],
      subCategoryId: filters.productId?.[1],
      productId: filters.productId?.[2],
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page, params])
  useEffect(() => {
    fetch()
  }, [fetch])
  const [createForm] = Form.useForm()
  const [visible, setVisible] = useState<boolean>(false)
  const onConfig = () => {
    setVisible(true)
  }
  const onCancel = () => {
    setVisible(false)
  }
  const onFinish = useCallback(
    (valuse: any) => {
      const reqParams = (valuse.bindId ?? []).map((v) => ({
        deviceId: params.id,
        relationDeviceId: v,
      }))
      createBindDeviceApi(reqParams, params.id, () => {
        setVisible(false)
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params],
  )
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text={t('$设备关系$')} onBack={() => history.back()} />
        </div>
      }
      mainClassName={styles.main}
    >
      <div className={styles.MaterielStatic}>
        <div className={styles.item}>
          {` ${t('$设备名称$')}：${query?.deviceName ?? '--'}   ${t('$设备编号$')}：${
            query?.deviceCode ?? '--'
          }   ${t('$所属产品$')}：${query?.categoryName ?? '--'}
            ${t('$设备位置$')}：${query?.areaName ?? '--'}`}
        </div>
      </div>
      <NewTitle renderOperate={<FuncButton code={['config']} onClick={onConfig} />}>
        <FilterForm
          form={filterForm}
          onSearch={() => {
            updateFilters()
            setPage((p) => ({
              ...p,
              pageNum: 1,
            }))
          }}
          onReset={onReset}
        />
      </NewTitle>
      <Table
        order
        key={'id'}
        columns={columns}
        dataSource={devicePages}
        total={deviceTotal}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <CraeteBindForm
        visible={visible}
        form={createForm}
        confirmLoading={createLoading}
        onCancel={onCancel}
        onFinish={onFinish}
      />
    </MainWithCard>
  )
}
export default DeviceBind
