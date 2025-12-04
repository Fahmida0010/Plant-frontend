// import { Navigate} from 'react-router'
// import LoadingSpinner from '../components/Shared/LoadingSpinner'
// import { useState } from 'react'

// const SellerRoute = ({ children }) => {
//  const {role} = useState()

//   if (loading) return <LoadingSpinner />
//   if (role === 'seller') return children
//   return <Navigate to='/'replace='true'/>
// }

// export default SellerRoute 


import { Navigate } from 'react-router'
import LoadingSpinner from '../components/Shared/LoadingSpinner'
import useRole from '../hooks/useRole'   // ⭐ MAKE SURE THIS EXISTS

const SellerRoute = ({ children }) => {

  const { role, loading } = useRole()   // ⭐ Correct way

  if (loading) return <LoadingSpinner />

  if (role === 'seller') return children

  return <Navigate to='/' replace />
}

export default SellerRoute
