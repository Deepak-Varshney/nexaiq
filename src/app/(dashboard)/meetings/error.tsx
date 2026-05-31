'use client'

import { ErrorState } from "@/components/error-state"

const ErrorPage = () => {
  return (
    <ErrorState title="Error Loading Meetings" description="Something went wrong"/>
  )
}

export default ErrorPage