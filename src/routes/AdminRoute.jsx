import { useState } from "react"
import { Navigate } from "react-router"
import LoadingSpinner from "../components/Shared/LoadingSpinner"

const AdminRoute = ({ children }) => {
 const {role, isRoleLoading} = useState()

  if (loading) return <LoadingSpinner/>
  if (role === 'admin') return children
  return <Navigate to='/'replace='true'/>
}

export default AdminRoute