import Container from '../../components/Shared/Container'
import Heading from '../../components/Shared/Heading'
import Button from '../../components/Shared/Button/Button'
import PurchaseModal from '../../components/Modal/PurchaseModal'
import { useState } from 'react'
import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import LoadingSpinner from '../../components/Shared/LoadingSpinner'

const PlantDetails = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { id } = useParams()

  const { data: plant = {}, isLoading } = useQuery({
    queryKey: ['plant', id],
    queryFn: async () => {
      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/plants/${id}`
      )
      return result.data
    },
  })

  if (isLoading) return <LoadingSpinner />

  const { image, name, description, category, quantity, price, seller } = plant

  return (
    <Container>
      <div className='mx-auto flex flex-col lg:flex-row justify-between w-full gap-12'>
        <div className='flex flex-col gap-6 flex-1'>
          <div className='w-full overflow-hidden rounded-xl'>
            <img className='object-cover w-full' src={image} alt='header' />
          </div>
        </div>

        <div className='md:gap-10 flex-1'>
          <Heading title={name} subtitle={`Category: ${category}`} />
          <hr className='my-6' />

          <p className='text-lg font-light text-neutral-500'>{description}</p>
          <hr className='my-6' />

          {/* Seller Info */}
          <div className='text-xl font-semibold flex items-center gap-2'>
            <div>Seller: {seller?.name}</div>
            <img
              className='rounded-full'
              height='30'
              width='30'
              referrerPolicy='no-referrer'
              src={seller?.image}
              alt='Seller'
            />
          </div>

          <hr className='my-6' />

          <p className='font-light text-neutral-500'>
            Quantity: {quantity} Units Left Only!
          </p>

          <hr className='my-6' />

          <div className='flex justify-between'>
            <p className='font-bold text-3xl text-gray-500'>Price: {price}$</p>
            <Button label='Purchase' onClick={() => setIsOpen(true)} />
          </div>

          <hr className='my-6' />

          <PurchaseModal
            plant={plant}
            closeModal={() => setIsOpen(false)}
            isOpen={isOpen}
          />
        </div>
      </div>
    </Container>
  )
}

export default PlantDetails
