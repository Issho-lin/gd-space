import { ThingModel } from '@/api/building'
import { useRequest } from 'ahooks'

export function useThingModelApi() {
  /**分页查询分类 */
  const {
    run: getMonitorGroupPages,
    loading,
    data: { records: groupPages, total } = { records: [], total: 0 },
  } = useRequest(
    async (params: ThingModel.ReqMonitorGroupPages) => {
      const res = await ThingModel.getMonitorGroupPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  /** 查询一级分类列表 */
  const { run: getMainGroupList, data: mainGroupList = [] } = useRequest(
    async (params: { projectId: number }) => {
      const res = await ThingModel.getMainGroupListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({
          label: item.groupName,
          value: item.id,
        }))
      }
    },
    { manual: true },
  )

  /** 根据产品查询属性 */
  const {
    run: getMonitorListByProductCode,
    loading: subLoading,
    data: { records: subMonitorList, total: subTotal } = { records: [], total: 0 },
  } = useRequest(
    async (params: ThingModel.ReqMonitorList) => {
      const res = await ThingModel.getMonitorListByProductCodeApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  /** 新增分组 */
  const addMonitorGroup = useRequest(
    async (params: ThingModel.ReqAddMonitorGroup, onSuccess?: VoidFunction) => {
      const res = await ThingModel.addMonitorGroupApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  /** 更新分组 */
  const updateMonitorGroup = useRequest(
    async (params: ThingModel.ReqUpdateMonitorGroup, onSuccess?: VoidFunction) => {
      const res = await ThingModel.updateMonitorGroupApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  /** 删除分组 */
  const deleteMonitorGroup = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      const res = await ThingModel.deleteMonitorGroupApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  /** 查询分组对应的属性 */
  const { runAsync: getGroupMonitorList, data: groupMonitorList = [] } = useRequest(
    async (params: { id: number }) => {
      const res = await ThingModel.getGroupMonitorListApi(params)
      if (res.code) {
        return res.data
      }
    },
    { manual: true },
  )

  return {
    getMonitorGroupPages,
    loading,
    groupPages,
    total,
    getMainGroupList,
    mainGroupList,
    getMonitorListByProductCode,
    subLoading,
    subMonitorList,
    subTotal,
    addMonitorGroup,
    updateMonitorGroup,
    deleteMonitorGroup,
    getGroupMonitorList,
    groupMonitorList,
  }
}
