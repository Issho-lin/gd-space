import { useFormColumn } from './const'
import SelectField from './selectField'
import styles from './index.module.less'
import MainWithCard from '@/layouts/withCard'
import { useLocation, useNavigate } from 'react-router-dom'
import { Back, Button, Table } from '@/components'
import { useApi, useColumn } from '@hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { EnergyCfg } from '@/api/energy'

const FormConfig: React.FC = () => {
  const location = useLocation()
  const { useEnergyFormCfgApi } = useApi('EnergyCfg')
  const {
    list,
    queryEnergyListApi,
    updateFormUpdateApi,
    deleteFormItemApi,
    changeFormRequireApi,
    changeFormStatusApi,
    sortFormListApi,
  } = useEnergyFormCfgApi()
  const initConfirmKeys = useMemo(() => {
    return list.map((v) => v.fieldVO.id)
  }, [list])

  const sortList = useMemo(() => {
    return list.sort((a, b) => a.sort - b.sort)
  }, [list])

  const [visible, setVisible] = useState<boolean>(false)

  const navigate = useNavigate()
  const onFieldManage = useCallback(() => {
    if (location.state.projectId === undefined) return
    navigate('/lighting/energyManage/config/field', {
      state: { projectId: location.state.projectId },
    })
  }, [location])
  const fetchList = useCallback(() => {
    if (location.state.id === undefined) return
    queryEnergyListApi.run({ subItemTypeId: location.state.id })
  }, [queryEnergyListApi.run, location])
  const onFinish = useCallback(
    (values: EnergyCfg.ResEnergyFieldList[]) => {
      if (location.state.projectId === undefined || location.state.id === undefined) return
      const params = {
        projectId: location.state.projectId,
        subItemTypeId: location.state.id,
        fieldList: values.map((v) => v.id),
      }
      const onSuccess = () => {
        setVisible(false)
        fetchList()
      }
      updateFormUpdateApi.run(params, onSuccess)
    },
    [location, updateFormUpdateApi.run, fetchList],
  )
  const onChangeStatus = useCallback(
    (record: EnergyCfg.ResEnergyFormList, bool: boolean) => {
      changeFormStatusApi.run({ id: record.id, status: +!bool }, fetchList)
    },
    [changeFormStatusApi.run, fetchList],
  )
  const onChangeRequired = useCallback(
    (record: EnergyCfg.ResEnergyFormList, bool: boolean) => {
      changeFormRequireApi.run({ id: record.id, required: +!bool }, fetchList)
    },
    [changeFormRequireApi.run, fetchList],
  )

  const onClick = useCallback(
    (action: string, record: EnergyCfg.ResEnergyFormList) => {
      if (action === 'delete') {
        deleteFormItemApi.run({ id: record.id }, fetchList)
      }
    },
    [deleteFormItemApi.run, fetchList],
  )
  const onSort = useCallback(
    (record: EnergyCfg.ResEnergyFormList, action: boolean) => {
      let idx = action ? -1 : 1
      idx += sortList.findIndex((item) => item.id === record.id)
      const targetRecord = sortList[idx]
      const params = [
        { id: targetRecord.id, sort: record.sort },
        { id: record.id, sort: targetRecord.sort },
      ]
      sortFormListApi.run(params, fetchList)
    },
    [sortList, sortFormListApi.run, fetchList],
  )
  const [columns] = useColumn({
    _columns: useFormColumn({ onChangeStatus, onChangeRequired }),
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 120,
    onClick: onClick,
    renderCustom: {
      edit: (record: EnergyCfg.ResEnergyFormList) => {
        const disabledStyle: React.CSSProperties = { pointerEvents: 'none', color: '#BBCBE5' }
        const isFirst = sortList[0].id === record.id
        const isLast = sortList[sortList.length - 1].id === record.id
        return [
          <a
            key={1}
            style={isFirst ? disabledStyle : undefined}
            onClick={() => onSort(record, true)}
          >
            上移
          </a>,
          <a
            key={2}
            style={isLast ? disabledStyle : undefined}
            onClick={() => onSort(record, false)}
          >
            下移
          </a>,
        ]
      },
    },
  })
  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back
            dir="rtl"
            text="表单配置"
            onBack={() => {
              navigate('/lighting/energyManage/config', { replace: true, state: { key: '2' } })
            }}
          />
          <Button.Group>
            <Button onClick={() => setVisible(true)}>选用</Button>
            <Button onClick={onFieldManage}>字段管理</Button>
          </Button.Group>
        </div>
      }
      mainClassName={styles.main}
    >
      <Table
        order
        rowKey="id"
        loading={queryEnergyListApi.loading}
        dataSource={sortList}
        columns={columns}
        pagination={false}
      />
      <SelectField
        visible={visible}
        initConfirmKeys={initConfirmKeys}
        onCancel={() => setVisible(false)}
        onFinish={onFinish}
      />
    </MainWithCard>
  )
}

export default FormConfig
