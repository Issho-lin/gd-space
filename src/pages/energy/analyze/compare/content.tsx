import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import Filter from './filter'
import { Form, message, Row } from 'antd'
import { FuncButton } from '@components'
import LineChart from './line'
import AddModel from './add/model'
import AddSubItemModel from './add/subitem'
import AddTime from './add/time'
import { DefaultValuesContext } from '.'
import { useApi } from '@hooks'

const Content: React.FC = () => {
  const [searchParams, setSearchParams] = useState<any>({ timeType: 0 })
  const [addParams, setAddParams] = useState<any>({})
  //时间维度
  const [timeType, setTimeType] = useState(0)
  const { tabKey, projectId } = useContext(DefaultValuesContext)

  const { useCompareApi } = useApi('EnergyCompare')
  const { getModelCompare, modelData, getSubItemCompare, subItemData, getTimeCompare, timeData } =
    useCompareApi()

  const { energyList } = useContext(DefaultValuesContext)

  const energyOptions = useMemo(() => {
    return (
      energyList?.map((v) => {
        return {
          label: v.typeName,
          value: v.id,
          measureType: v.measureType,
          unit: v.basicUnitKwh,
        }
      }) || []
    )
  }, [energyList])

  const onSearch = useCallback((v) => {
    setSearchParams(v)
  }, [])

  const [timeVisible, setTimeVisible] = useState(false)
  const [modelVisible, setModelVisible] = useState(false)
  const [subItemVisible, setSubItemVisible] = useState(false)
  const [timeForm] = Form.useForm()
  const [subItemForm] = Form.useForm()
  const [modelForm] = Form.useForm()

  const [timeFormData, setTimeFormData] = useState()
  const [modelFormData, setModelFormData] = useState()
  const [subItemFormData, setSubItemFormData] = useState()

  const [msg, ctxHolder] = message.useMessage()
  const onAdd = useCallback(() => {
    switch (tabKey) {
      case 'time':
        if (!searchParams?.subItemId) {
          return msg.info('请选择模型分项')
        }
        console.log(searchParams)
        setTimeVisible(true)
        setTimeFormData(timeForm?.getFieldsValue())
        break
      case 'model':
        setModelVisible(true)
        setModelFormData(modelForm?.getFieldsValue())
        break
      case 'subitem':
        setSubItemVisible(true)
        setSubItemFormData(subItemForm?.getFieldsValue())
        break
      default:
        break
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelForm, searchParams, subItemForm, tabKey, timeForm])

  const onFinish = useCallback((values: any) => {
    setAddParams(values)
  }, [])

  useEffect(() => {
    const params: any = {
      ...searchParams,
      ...addParams,
      subItemName: undefined,
      timePeriod: tabKey === 'time' ? undefined : searchParams?.timePeriod,
      energyModelSubItemId: tabKey !== 'time' ? undefined : searchParams?.energyModelSubItemId,
      subItemId: tabKey !== 'time' ? undefined : searchParams?.subItemId,
    }

    switch (tabKey) {
      case 'time':
        if (
          !params?.subItemId ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.timePeriodOne
        )
          return
        getTimeCompare(params)?.then((res: any) => {
          if (res.code === 200) {
            setTimeVisible(false)
          }
        })
        break
      case 'model':
        if (
          !params?.timePeriod ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.modelIdOne
        )
          return
        getModelCompare(params)?.then((res: any) => {
          if (res.code === 200) {
            setModelVisible(false)
          }
        })
        break
      case 'subitem':
        if (
          !params?.timePeriod ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.subItemIdOne ||
          !params?.subItemNameOne
        )
          return
        getSubItemCompare(params)?.then((res: any) => {
          if (res.code === 200) {
            setSubItemVisible(false)
          }
        })
        break
      default:
        break
    }
  }, [addParams, getModelCompare, getSubItemCompare, getTimeCompare, searchParams, tabKey])

  const [chartData, setChartData] = useState({ xData: [], seriesData: [] })

  useEffect(() => {
    const params: any = {
      ...searchParams,
      ...addParams,
    }
    switch (tabKey) {
      case 'time':
        if (
          !params?.subItemId ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.timePeriodOne
        ) {
          setChartData({ xData: [], seriesData: [] })
          return
        }

        if (!!timeData?.xData?.length) {
          setChartData(timeData)
        }
        break
      case 'model':
        if (
          !params?.timePeriod ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.modelIdOne
        ) {
          setChartData({ xData: [], seriesData: [] })
          return
        }
        if (!!modelData?.xData?.length) {
          setChartData(modelData)
        }

        break
      case 'subitem':
        if (
          !params?.timePeriod ||
          (!params?.timeType && params?.timeType !== 0) ||
          !params?.subItemIdOne ||
          !params?.subItemNameOne
        ) {
          setChartData({ xData: [], seriesData: [] })
          return
        }
        if (!!subItemData?.xData?.length) {
          setChartData(subItemData)
        }

        break
      default:
        break
    }
  }, [addParams, modelData, searchParams, subItemData, tabKey, timeData])

  return (
    <>
      <Row justify="space-between">
        <FuncButton code={['add']} onClick={onAdd} />
        <Filter
          onSearch={onSearch}
          tabKey={tabKey}
          energyOptions={energyOptions}
          projectId={projectId}
          timeType={timeType}
          setTimeType={setTimeType}
        />
      </Row>

      <AddModel
        visible={modelVisible}
        onCancel={() => {
          setModelVisible(false)
          modelForm.setFieldsValue(modelFormData)
        }}
        onFinish={onFinish}
        confirmLoading={false}
        form={modelForm}
        energyOptions={energyOptions}
        projectId={projectId}
        tabKey={tabKey}
      />

      <AddSubItemModel
        visible={subItemVisible}
        onCancel={() => {
          setSubItemVisible(false)
          subItemForm.setFieldsValue(subItemFormData)
        }}
        onFinish={onFinish}
        confirmLoading={false}
        form={subItemForm}
        energyOptions={energyOptions}
        projectId={projectId}
        tabKey={tabKey}
      />

      <AddTime
        visible={timeVisible}
        onCancel={() => {
          setTimeVisible(false)
          timeForm.setFieldsValue(timeFormData)
        }}
        onFinish={onFinish}
        confirmLoading={false}
        form={timeForm}
        timeType={timeType}
        tabKey={tabKey}
        projectId={projectId}
      />
      <LineChart chartData={chartData} subItemName={searchParams?.subItemName} />
      {ctxHolder}
    </>
  )
}
export default Content
