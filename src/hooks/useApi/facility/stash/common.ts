import { StashCommon } from '@/api/facility'
import { useCallback, useState } from 'react'

export function useUserEmployee() {
  const [employeeInfo, setEmployeeInfo] = useState<StashCommon.ResUserInfo>()

  const getOneByUserId = useCallback(async (userId: number) => {
    try {
      const res = await StashCommon.getOneByUserIdApi(userId)
      const { code, data } = res
      if (code === 200) {
        setEmployeeInfo(data)
        return data
      }
    } catch (error) {}
  }, [])

  return {
    employeeInfo,
    getOneByUserId,
  }
}
