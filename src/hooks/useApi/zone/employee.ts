import { ZoneEmployee } from '@/api/zone'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useEmployeeApi() {
  const {
    run: getEmployeePage,
    data: { records = [], total = 0 } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: ZoneEmployee.ReqEmployeePage) => {
      const res = await ZoneEmployee.getEmployeePageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { records: [], total: 0 }
    },
    { manual: true },
  )
  const { run: addEmployee, loading: addLoading } = useRequest(
    async (params: ZoneEmployee.ReqAddEmployee, onSuccess?: VoidFunction) => {
      const res = await ZoneEmployee.addEmployeeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateEmployee, loading: updateLoading } = useRequest(
    async (params: ZoneEmployee.ReqUpdateEmployee, onSuccess?: VoidFunction) => {
      const res = await ZoneEmployee.updateEmployeeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteEmployee } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneEmployee.deleteEmployeeApi(params)
      return Promise.resolve(res.code)
    },
    { manual: true },
  )

  const { run: downloadEmployeeExcelTemplate } = useRequest(
    async () => {
      const res = await (<any>ZoneEmployee.downloadEmployeeExcelTemplateApi())
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  const { runAsync: importEmployee, loading: importLoading } = useRequest(
    async (
      params: ZoneEmployee.ReqImportEmployee,
      onSuccess?: VoidFunction,
      onError?: (error: any) => void,
    ) => {
      const res = await ZoneEmployee.importEmployeeExcelApi(params)
      console.log(res)
      if (res.data instanceof Blob) {
        onError?.(res)
        return
      }
      onSuccess?.()
    },
    { manual: true },
  )

  return {
    getEmployeePage,
    records,
    total,
    pageLoading,
    addEmployee,
    addLoading,
    updateEmployee,
    updateLoading,
    deleteEmployee,
    downloadEmployeeExcelTemplate,
    importEmployee,
    importLoading,
  }
}

export function useEmployeeList() {
  const {
    run: getEmployeeList,
    data: employeeList = [],
    loading,
  } = useRequest(
    async (params: ZoneEmployee.ReqEmployeeList) => {
      const res = await ZoneEmployee.getEmployeeListApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )
  const { run: saveAdmin, loading: saveLoading } = useRequest(
    async (params: ZoneEmployee.ReqSaveAdmin, onSuccess?: VoidFunction) => {
      const res = await ZoneEmployee.saveAdminApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteAdmin } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneEmployee.deleteAdmin(params)
      return res.code
    },
    { manual: true },
  )
  return { getEmployeeList, employeeList, loading, saveAdmin, saveLoading, deleteAdmin }
}
