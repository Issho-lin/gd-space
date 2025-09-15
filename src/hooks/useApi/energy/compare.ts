import { EnergyCompare } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useCompareModelListApi() {
  const { runAsync: getModelList, data: modelList } = useRequest(
    async (params: EnergyCompare.ReqCompareAnalysisModelListParams) => {
      const res: any = await EnergyCompare.fetchCompareAnalysisModelListApi(params)
      const { code } = res
      if (code === 200) {
        return res.data.map((item) => ({
          label: item.modelName,
          value: item.id,
          level: 1,
          isLeaf: false,
        }))
      }
      return []
    },
    { manual: true },
  )

  return {
    getModelList,
    modelList,
  }
}

export function useCompareApi() {
  const colorList = ['#308DFD', '#7978FF', '#ee765d', '#74e0a3', '#ffa944']
  //模型对比分析
  const { runAsync: getModelCompare, data: modelData } = useRequest(
    async (params: EnergyCompare.modelCompareAnalysisParams) => {
      const res: any = await EnergyCompare.modelCompareAnalysis(params)
      const { code } = res
      if (code === 200) {
        return {
          xData:
            res?.data?.[0]?.analysisList?.map((item) => {
              return item.xpos
            }) || [],
          seriesData: res.data?.map((item, index) => {
            return {
              name: item.modelName,
              color: colorList[index],
              data:
                item.analysisList?.map((j) => {
                  return j.flow
                }) || [],
              analysisList: item.analysisList,
            }
          }),
          unit: res?.data?.[0]?.unit,
          type: 'model',
          code: res.code,
        }
      }
      return { xData: [], seriesData: [] }
    },
    { manual: true },
  )

  //分项对比分析
  const { runAsync: getSubItemCompare, data: subItemData } = useRequest(
    async (params: EnergyCompare.subItemCompareAnalysisParams) => {
      const res: any = await EnergyCompare.subItemCompareAnalysis(params)
      const { code } = res
      if (code === 200) {
        return {
          xData:
            res?.data?.[0]?.analysisList?.map((item) => {
              return item.xpos
            }) || [],
          seriesData: res.data?.map((item, index) => {
            return {
              name: item.subItemName,
              color: colorList[index],
              data:
                item.analysisList?.map((j) => {
                  return j.flow
                }) || [],
              analysisList: item.analysisList,
            }
          }),
          unit: res?.data?.[0]?.unit,
          type: 'subItem',
          code: res.code,
        }
      }
      return { xData: [], seriesData: [] }
    },
    { manual: true },
  )
  //时间段对比分析
  const { runAsync: getTimeCompare, data: timeData } = useRequest(
    async (params: EnergyCompare.timeCompareAnalysisParams) => {
      const res: any = await EnergyCompare.timeCompareAnalysis(params)
      const { code } = res
      if (code === 200) {
        return {
          xData:
            res?.data?.analysisList?.map((item) => {
              return item.xdate
            }) || [],
          seriesData: res.data?.timePeriodList?.map((name, index) => {
            return {
              name: name,
              color: colorList[index],
              data:
                res?.data?.analysisList?.map((item) => {
                  return item?.timeFlowVOList[index]?.flow
                }) || [],
              analysisList: res?.data?.analysisList?.map((item) => {
                return item?.timeFlowVOList[index]
              }),
            }
          }),
          unit: res?.data?.unit,
          type: 'time',
          code: res.code,
        }
      }
      return { xData: [], seriesData: [] }
    },
    { manual: true },
  )

  return {
    getModelCompare,
    modelData,
    getSubItemCompare,
    subItemData,
    getTimeCompare,
    timeData,
  }
}
