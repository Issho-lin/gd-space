// /*
//  * @Author: linqibin
//  * @Date: 2022-01-14 15:57:22
//  * @LastEditors: linqibin
//  * @LastEditTime: 2024-02-05 14:53:39
//  * @Description: 门禁授权
//  *
//  * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
//  */
// import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
// import { Tabs } from 'antd'
// // import { ClientTable, StaffTable } from './table'
// import ClientAuth from './client'
// import StaffAuth from './staff'
// import Temporary from '@/pages/community/access/temporary'
// import Detail from './detail'
// import { Form } from '@/components'
// import AddForm from './addForm'
// import { useApi } from '@/hooks'
// import styles from './index.module.less'
// import type { UserType } from '@/api/community/access/auth'
// import { useLocation } from 'react-router-dom'
// import Main from '@/layouts/main'

// const AccessAuth: React.FC = () => {
//   const location = useLocation()

//   const { useAccessAuthUserApi } = useApi('AccessAuth')
//   const { fetchUserInfo } = useAccessAuthUserApi()

//   const [showDetail, setShowDetail] = useState(false)
//   const [userType, setUserType] = useState<UserType>('client')
//   const [id, setId] = useState<number>()
//   const [showModal, setShowModal] = useState(false)
//   const [userId, setUserId] = useState<string>()
//   const [projectId, setProjectId] = useState<number>()
//   const [actionType, setActionType] = useState('')
//   const [passType, setPassType] = useState<number>()

//   const [form] = Form.useForm()

//   const detailRef = useRef<any>(null)
//   const tempRef = useRef<any>(null)

//   const handleTableAction = useCallback(
//     async (type: string, record: any) => {
//       const _id = record.clientId || record.employeeId || record.personId
//       const _type = record.clientId ? 'client' : record.employeeId ? 'staff' : 'temporary'
//       setActionType(_type)
//       switch (type) {
//         case 'detail':
//           setShowDetail(true)
//           setId(_id)
//           setUserType(_type)
//           setProjectId(record.projectId)
//           setPassType(record.passType)
//           break
//         case 'auth':
//           console.log(record)
//           setProjectId(record.projectId)
//           const res = await fetchUserInfo({ id: _id }, _type)
//           setUserId(res?.userId)
//           setShowModal(true)
//           // if (!record.projectId) {
//           //   setActionType('detail')
//           // }
//           break

//         default:
//           break
//       }
//     },
//     [fetchUserInfo],
//   )

//   useEffect(() => {
//     if (!showDetail) {
//       setId(undefined)
//       setProjectId(undefined)
//       setUserId(undefined)
//       form.resetFields()
//     }
//   }, [form, showDetail])

//   useEffect(() => {
//     if (!showModal) {
//       setUserId(undefined)
//       setProjectId(undefined)
//     }
//   }, [showModal])

//   const Content = useMemo(() => {
//     switch (location.pathname) {
//       case '/community/access-client-auth':
//         return <ClientAuth onAction={handleTableAction} />
//       case '/community/access-staff-auth':
//         return <StaffAuth onAction={handleTableAction} />
//       case '/community/access-temporary-auth':
//         return <Temporary auth={true} handleDetail={handleTableAction} ref={tempRef} />
//       default:
//         return (
//           <Tabs className="custom-tabs">
//             <Tabs.TabPane tab="住户授权" key={1}>
//               <ClientAuth onAction={handleTableAction} />
//             </Tabs.TabPane>
//             <Tabs.TabPane tab="员工授权" key={2}>
//               <StaffAuth onAction={handleTableAction} />
//             </Tabs.TabPane>
//             <Tabs.TabPane tab="临时人员授权" key={3}>
//               <Temporary auth={true} handleDetail={handleTableAction} ref={tempRef} />
//             </Tabs.TabPane>
//           </Tabs>
//         )
//     }
//   }, [handleTableAction, location.pathname])

//   const onAuthSuccess = useCallback(
//     (data) => {
//       setShowModal(false)
//       if (data?.supportCard) {
//         // 刷新卡号
//         form.setFieldsValue({
//           icCardNo: data.icCardNo,
//         })
//       }
//       if (showDetail) {
//         detailRef.current?.fetchList()
//       }
//       if (actionType === 'temporary') {
//         // 刷新列表
//         tempRef.current?.fetchList()
//       }
//     },
//     [actionType, form, showDetail],
//   )

//   useEffect(() => {
//     console.log(showDetail)
//   }, [showDetail])

//   return (
//     <Main>
//       <div className={styles['access-auth']}>
//         {/* <Title /> */}
//         {Content}
//         <Detail
//           ref={detailRef}
//           visible={showDetail}
//           onClose={() => {
//             setShowDetail(false)
//           }}
//           type={userType}
//           form={form}
//           id={id}
//           onAuth={(uid, pid) => {
//             if (location.pathname === '/community/access-staff-auth') {
//               setActionType('staff')
//             } else {
//               setProjectId(pid)
//             }
//             setShowModal(true)
//             setUserId(uid)
//           }}
//           getUserId={setUserId}
//           passType={passType}
//         />
//         <AddForm
//           visible={showModal}
//           onCancel={() => {
//             setShowModal(false)
//           }}
//           userId={userId}
//           projectId={projectId}
//           actionType={actionType}
//           onSuccess={onAuthSuccess}
//           onChangeProject={setProjectId}
//         />
//       </div>
//     </Main>
//   )
// }
// export default AccessAuth
