import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import axios from 'axios'
import useAuth from '../../hooks/useAuth'

const PurchaseModal = ({ closeModal, isOpen, plant }) => {
  const { user } = useAuth()

  const {
    _id,
    name,
    category,
    price,
    description,
    image,
    seller,
  } = plant || {}

  const handlePayment = async () => {
    const paymentInfo = {
      plantId: _id,
      name,
      category,
      price,
      description,
      image,
      quantity: 1,
      seller,
      customer: {
        name: user?.displayName,
        email: user?.email,
        image: user?.photoURL,
      },
    }

    const result = await axios.post(
      `${import.meta.env.VITE_API_URL}/create-checkout-session`,
      paymentInfo
    )
    // Redirect user to Stripe Checkout
    if (result.data?.url) {
      window.location.replace(result.data.url)
    }
  }

  return (
    <Dialog open={isOpen} onClose={closeModal} className='relative z-10'>
      <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
        <div className='flex min-h-full items-center justify-center p-4'>
          <DialogPanel className='w-full max-w-md bg-white p-6 shadow-xl rounded-2xl'>
            <DialogTitle className='text-lg font-medium text-center'>
              Review Info Before Purchase
            </DialogTitle>

            <div className='mt-4 space-y-2 text-sm text-gray-600'>
              <p>Plant: {name}</p>
              <p>Category: {category}</p>
              <p>Customer: {user?.displayName}</p>
              <p>Price: ${price}</p>
              <p>Available Quantity: 5</p>
            </div>

            <div className='flex mt-4 justify-around'>
              <button
                onClick={handlePayment}
                className='rounded-md bg-green-100 px-4 py-2 text-green-900 hover:bg-green-200'
              >
                Pay
              </button>

              <button
                onClick={closeModal}
                className='rounded-md bg-red-100 px-4 py-2 text-red-900 hover:bg-red-200'
              >
                Cancel
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  )
}

export default PurchaseModal

