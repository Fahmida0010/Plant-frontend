// import React from 'react';
// import { useSearchParams, Link } from 'react-router';
// import axios from 'axios';
// import { useEffect } from 'react';
// import { HiMiniCheckBadge } from "react-icons/hi2";


// const PaymentSuccess = () => {
//     const [searchParams] = useSearchParams();
//     const sessionId = searchParams.get('session_id');
    
//     useEffect(() => {
//         if (sessionId) {
//             confirmPayment();
//         }
//     }, [sessionId]);


//       return (
//         <div className="flex flex-col items-center justify-center">
//             <div className="bg-white p-10 rounded-lg shadow-lg text-center">
//              <HiMiniCheckBadge/> className="h-16 w-16 text-green-500 mx-auto mb-4" /> 
//                 <h1 className="text-3xl font-bold text-gray-800 mb-2">
//                     Payment Successful!
//                 </h1>
                
//                 <p className="text-gray-600 mb-6">
//                     Thank you for your purchase. Your order is being processed.
//                 </p>

//                 <Link to="/dashboard/my-orders">
//                     <div className="inline-block bg-lime-500 text-white font-semibold py-2 px-4 rounded">
//                         Go to My Orders
//                     </div>
//                 </Link>
//             </div>
//         </div>
//     );
// };

// export default PaymentSuccess;

import React, { useEffect } from "react";
import { useSearchParams, Link } from "react-router";
import axios from "axios";
import { HiMiniCheckBadge } from "react-icons/hi2";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");

  // --- CONFIRM PAYMENT FUNCTION ---
  const confirmPayment = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/payment-success`,
        { sessionId }
      );

      console.log("Payment confirm response:", res.data);
    } catch (error) {
      console.error("Error confirming payment:", error);
    }
  };

  useEffect(() => {
    if (sessionId) {
      confirmPayment();
    }
  }, [sessionId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-10 rounded-lg shadow-lg text-center">
        
        {/* FIXED ICON */}
        <HiMiniCheckBadge className="h-16 w-16 text-green-500 mx-auto mb-4" />

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order is being processed.
        </p>

        <Link to="/dashboard/my-orders">
          <div className="inline-block bg-lime-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-lime-700 transition">
            Go to My Orders
          </div>
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
