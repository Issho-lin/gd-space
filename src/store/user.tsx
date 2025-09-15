/*
 * @Author: linqibin
 * @Date: 2023-05-08 11:02:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 10:00:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { Common as CommonApi } from '@api'
import { User as UserApi } from '@api'
import { enableMapSet } from 'immer'
import { Icon } from '@components'

type UserState = {
  userType: number
  setUserType: (payload: number) => void
  userId: number
  setUserId: (payload: number) => void
  userInfo: UserApi.PersonInfoType
  setUserInfo: (payload: UserApi.PersonInfoType) => void
  getUserInfo: () => Promise<UserApi.PersonInfoType>
  updateRealName: (payload: string) => void
  updateHeadPhoto: (payload: string) => void
  roleNames: string[]
  projectNames: string[]
  headPhoto: string
  imagePath: string
}

enableMapSet()

export const useUserStore = create<UserState>()(
  devtools(
    persist(
      immer((set, get) => ({
        roleNames: [],
        projectNames: [],
        headPhoto: '',
        userType: 0,
        setUserType: (payload) => {
          set({ userType: payload })
        },
        userId: -1,
        setUserId: (payload) => {
          set({ userId: payload })
        },
        // @ts-ignore
        userInfo: {},
        setUserInfo: (payload) => {
          set({
            userInfo: payload,
            roleNames: payload.roleNames?.split(',') || [],
            projectNames: payload.projectNames?.split(',') || [],
            headPhoto: payload.headPhoto ? payload.imagePath + payload.headPhoto : '',
            imagePath: payload.imagePath,
          })
        },
        getUserInfo: async () => {
          const res = await UserApi.fetchPersonInfoApi()
          if (res.data) {
            get().setUserInfo(res.data)
          }
          return res.data
        },
        updateRealName: (payload) => {
          set((state) => ({
            userInfo: {
              ...state.userInfo,
              realName: payload,
            },
          }))
        },
        updateHeadPhoto: (payload) => {
          set({ headPhoto: payload })
        },
      })),
      {
        name: 'cache_user',
        partialize: (state) => ({ userType: state.userType, userId: state.userId }),
      },
    ),
  ),
)

type MenuMap = Record<
  CommonApi.ResMenuType['resUrl'],
  {
    resName: CommonApi.ResMenuType['resName']
    resId: CommonApi.ResMenuType['resId']
  }
>

type UserResState = {
  defOrg: CommonApi.DefOrgType
  resMenu: CommonApi.ResMenuType[]
  sysMenu: CommonApi.ResMenuType
  msgMenu: CommonApi.ResMenuType
  resOrg: CommonApi.ResOrgType[]
  curOrg: CommonApi.ResOrgType
  logoInfo: CommonApi.LogoInfoType
  projectNum: number
  setUserRes: (payload: CommonApi.UserResOrgType) => void
  getUserRes: () => Promise<CommonApi.UserResOrgType>
  menuMap: MenuMap
  reconcileMenu: (payload: CommonApi.ResMenuType[]) => void
}

// const Home_Menu: any = {
//   // resId: 'home',
//   // resName: '首页',
//   // resType: '',
//   // resUrl: '/home',
//   // sort: 1,
//   // parentId: 1,
//   // resCode: 'home',
//   // parentName: 'string',
// }

const formatTreeData: any = (data: CommonApi.ResOrgType[], grandId?: number) => {
  return data?.map((item) => {
    const _grandId = grandId ?? item.orgId
    return {
      title: item.orgName,
      key: item.orgId,
      orgName: item.orgName,
      orgId: item.orgId,
      orgType: item.orgType,
      grandId: _grandId,
      children: formatTreeData(item.children, _grandId),
      isLeaf: !item.children?.length,
      icon: item.orgType === '1' ? <Icon name="org2" /> : <Icon name="project2" />,
    }
  })
}

const reconcileOrg = (tree: any, id?: number, type?: string): any => {
  let cur = null
  function loop(data: any) {
    for (const item of data) {
      if (item.orgId === id && item.orgType === type) {
        cur = item
        break
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        loop(item.children)
      }
    }
  }
  loop(tree)
  return cur
}

const reconcileProject = (org: any, tree: any[]) => {
  let projectNums = 0
  function loop2(cur: any) {
    if (cur.orgType === '0') {
      projectNums += 1
    }
    if (Array.isArray(cur.children) && cur.children.length > 0) {
      for (const item of cur.children) {
        loop2(item)
      }
    }
  }
  function loop(cur: any, data: any[]) {
    for (const item of data) {
      if (item.orgId === cur.orgId) {
        loop2(item)
        break
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        loop(cur, item.children)
      }
    }
  }
  loop(org, tree)
  return projectNums
}

export const useUserResStore = create<UserResState>()(
  devtools(
    persist(
      immer((set, get) => ({
        defOrg: {},
        resMenu: [],
        // @ts-ignore
        sysMenu: {},
        // @ts-ignore
        msgMenu: {},
        resOrg: [],
        logoInfo: {},
        menuMap: {},
        // @ts-ignore
        curOrg: {},
        projectNum: 0,
        reconcileMenu: (payload: CommonApi.ResMenuType[]) => {
          payload.forEach((item) => {
            if (item.resUrl && !item.children) {
              set((state) => {
                state.menuMap[item.resUrl] = {
                  resId: item.resId,
                  resName: item.resName,
                }
              })
            }
            if (Array.isArray(item.children) && item.children.length > 0) {
              get().reconcileMenu(item.children)
            }
          })
        },
        setUserRes: (payload) => {
          const menu = payload.resMenu
            .filter((item) => {
              if (item.resCode === 'system.settings') {
                set({ sysMenu: item })
              }
              if (item.resCode === 'message.center') {
                set({ msgMenu: item })
              }
              return (
                item.resCode !== 'system.settings' &&
                item.resCode !== 'home' &&
                item.resCode !== 'message.center'
              )
            })
            .map((item) => {
              if (item.children?.length === 1) {
                return item.children[0]
              }
              return item
            })
          console.log(menu)
          const resOrg = formatTreeData(payload.resOrg)
          const curOrg = reconcileOrg(resOrg, payload.defOrg.orgId, payload.defOrg.orgType)
          const projectNum = reconcileProject(curOrg, resOrg)
          set({
            defOrg: payload.defOrg,
            logoInfo: payload.logoInfo,
            resOrg,
            curOrg,
            projectNum,
            resMenu: menu,
          })
          get().reconcileMenu(payload.resMenu)
        },
        getUserRes: async () => {
          const res = await CommonApi.fetchUserResOrgApi()
          if (res.data) {
            get().setUserRes(res.data)
          }
          return res.data
        },
      })),
      {
        name: 'cache_userRes',
        partialize: (state) => ({ menuMap: state.menuMap }),
      },
    ),
  ),
)
