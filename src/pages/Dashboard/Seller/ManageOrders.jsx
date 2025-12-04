import { useQuery } from '@tanstack/react-query'
import SellerOrderDataRow from '../../../components/Dashboard/TableRows/SellerOrderDataRow'
import useAuth from '../../../hooks/useAuth'
import LoadingSpinner from '../../../components/Shared/LoadingSpinner'
import useAxiosSecure from '../../../hooks/useAxiosSecure'

const ManageOrders = () => {
  const { user } = useAuth()
 const axiosSecure = useAxiosSecure()
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders', user?.email],
    queryFn: async () => {
      const result = await axiosSecure(`/manage-orders/${user?.email}`)
      return result.data
    },
    
  })
  if (isLoading) return <LoadingSpinner />

  return (
    <>
      <div className='container mx-auto px-4 sm:px-8'>
        <div className='py-8'>
          <div className='-mx-4 sm:-mx-8 px-4 sm:px-8 py-4 overflow-x-auto'>
            <div className='inline-block min-w-full shadow rounded-lg overflow-hidden'>
              <table className='min-w-full leading-normal'>
                <thead>
                  <tr>
                    <th className='px-5 py-3 bg-white border-b text-left'>Name</th>
                    <th className='px-5 py-3 bg-white border-b text-left'>Customer</th>
                    <th className='px-5 py-3 bg-white border-b text-left'>Price</th>
                    <th className='px-5 py-3 bg-white border-b text-left'>Quantity</th>
                    <th className='px-5 py-3 bg-white border-b text-left'>Status</th>
                    <th className='px-5 py-3 bg-white border-b text-left'>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(orders => (
                    <SellerOrderDataRow key={orders._id} orders={orders} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ManageOrders



