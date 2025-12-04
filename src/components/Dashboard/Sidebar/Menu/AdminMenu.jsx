import { FaUserCog, FaUserSecret } from 'react-icons/fa'
import MenuItem from './MenuItem'

const AdminMenu = () => {
  return (
    <>
      <MenuItem icon={FaUserSecret} label='Manage Users' address='manage-users'/>
       
        <MenuItem icon=
        {FaUserSecret} label='Seller Requests'
         address='seller-requests'/>
    </>
  )
}

export default AdminMenu
