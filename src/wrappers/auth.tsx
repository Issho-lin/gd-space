/*
 * @Author: linqibin
 * @Date: 2023-05-04 17:46:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 17:32:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { getAuthorization } from '@/utils/tool'
import { Navigate } from 'react-router-dom'
import ResWrapper from './res'

interface IP {
  children: React.ReactNode
}

const AuthWrapper: React.FC<IP> = ({ children }) => {
  const token = getAuthorization()
  if (!token) {
    return <Navigate to="/login" />
  }
  return <ResWrapper>{children}</ResWrapper>
}
export default AuthWrapper
