import type { ConstantsParamsType } from '@/api/common'
import { useFetchConstantsApi } from '@/hooks/useApi/common'
import { useApi } from '@hooks'
import { Form } from 'antd'
import { useEffect, useState } from 'react'

export function useConsnt(constantsType: ConstantsParamsType, visible: boolean) {
  const { fetchConstants, constants } = useFetchConstantsApi()
  useEffect(() => {
    if (visible && !constants.length) {
      fetchConstants({ constantsType })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [constants.length, constantsType, visible])

  return constants.map((item) => ({ label: item.name, value: +item.code }))
}

export function useCrudEmployee() {
  const {
    ZoneEmployee: { useEmployeeApi },
  } = useApi('Zone')
  const { records, addEmployee, addLoading, updateEmployee, updateLoading, deleteEmployee } =
    useEmployeeApi()

  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()

  const [id, setId] = useState<number>()

  const onAdd = () => {
    setShowModal(true)
    setId(undefined)
  }

  const onEdit = (record: (typeof records)[0]) => {
    setShowModal(true)
    setId(record.id)
    form.setFieldsValue(record)
  }

  const onDelete = async (record: (typeof records)[0], cb?: VoidFunction) => {
    const code = await deleteEmployee({ id: record.id })
    if (code !== 200) {
      return
    }

    cb?.()
  }

  const onFinish = (values: any, cb?: (type: string) => void) => {
    console.log(values)
    if (!id) {
      addEmployee(values, () => {
        // setPage((p) => ({ ...p, pageNum: 1 }))
        setShowModal(false)
        cb?.('add')
      })
    } else {
      updateEmployee({ id, ...values }, () => {
        // setPage((p) => ({ ...p }))
        setShowModal(false)
        cb?.('edit')
      })
    }
  }

  return {
    showModal,
    setShowModal,
    onAdd,
    onEdit,
    onDelete,
    onFinish,
    confirmLoading: addLoading || updateLoading,
    form,
    id,
  }
}
