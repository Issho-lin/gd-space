/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-26 16:15:33
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import * as Login from './login'
import * as Common from './common'
import * as Setting from './setting'
import * as Open from './open'
import * as User from './user'
import * as Community from './community'
import * as BI from './bi'
import * as Operate from './operate'
import * as Home from './home'
import * as Integration from './integration'
import * as Buildings from './building'
import * as GdCenter from './gdcenter'
import * as Facility from './facility'
import * as Lighting from './lighting'
import * as Configuration from './configuration'
import * as Dispatch from './dispatch'
import * as Energy from './energy'
import * as Zone from './zone'
import * as CaseCenterBy3D from './caseCenterBy3D'
import * as Irrigation from './irrigation'
import * as ServiceArea from './serviceArea'

const modules = {
  Login,
  Common,
  User,
  Home,
  Integration,
  Buildings,
  GdCenter,
  Facility,
  Lighting,
  Configuration,
  Dispatch,
  Zone,
  CaseCenterBy3D,
  Irrigation,
  ServiceArea,
  ...Energy,
  ...Setting,
  ...Open,
  ...Community,
  ...BI,
  ...Operate,
}

type ModuleType<T extends keyof typeof modules> = {
  [key in keyof typeof modules]: ReturnType<() => (typeof modules)[T]>
}

// export default function useApi<T extends keyof ModuleType<T>>(...key: T[]) {
//   return Object.assign({}, ...key.map((k) => modules[k])) as typeof modules[T]
// }

export default function useApi<T extends keyof ModuleType<T>>(key: T) {
  const module = modules[key]
  return module
}
