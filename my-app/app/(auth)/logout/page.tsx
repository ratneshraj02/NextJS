import Link from 'next/link'
import React from 'react'

const LogoutPage = () => {
    return (
        <div>
            <Link href={{pathname : '/login',}}>Go to Login</Link>
        </div>
  );
}

export default LogoutPage