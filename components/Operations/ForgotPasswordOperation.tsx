"use client"

import { authServices } from "@/lib/web/services/authServices"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import ForgotPasswordForm from "../Auth/ForgotPassword/ForgotPasswordForm"
import { ErrorModal } from "../Shared/ErrorModal"

const ForgotPasswordOperation = () => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleForgotPassword = async (data: { email: string }) => {
    setIsLoading(true)
    setErrorMsg('')

    try {
      const response = await authServices.forgotPassword(data.email);
      
      if (response.data?.message) {
        toast.success(response.data.message);
        setIsSuccess(true);
      }
    } catch (error: any) {
      console.error("Password reset request failed:", error)
      const errorMessage = error.response?.data?.message ||
                         error.message ||
                         'Failed to send reset email. Please try again.'
      setErrorMsg(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center p-4 bg-gray-50">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md w-full">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Taxi Booking</h1>
            <p className="text-gray-600">Reset your password</p>
          </div>
          
          <div className="mb-8">
            <ForgotPasswordForm 
              onSubmit={handleForgotPassword} 
              isLoading={isLoading} 
              isSuccess={isSuccess} 
            />
          </div>
          
          <div className="text-center text-sm text-gray-600">
            <p>Remember your password?{' '}
              <a 
                href="/login" 
                className="font-medium text-primary hover:text-primary/90 transition-colors"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Taxi Booking. All rights reserved.</p>
        </div>
      </div>
      
      <ErrorModal
        isOpen={!!errorMsg}
        onClose={() => setErrorMsg('')}
        title="Error"
        errorMessage={errorMsg}
      />
    </div>
  )
}

export default ForgotPasswordOperation
