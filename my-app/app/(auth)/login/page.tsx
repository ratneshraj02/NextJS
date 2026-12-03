import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const LoginPage = () => {
	return (
		<div>
			<Image
				src={'./image.svg'}
				alt="Image"
				width={200}
				height={300}></Image>
			<h2>LoginPage</h2>

			<p>
				Don't have an account <Link href={{ pathname: '/signup' }}>Signup</Link>
			</p>
		</div>
	);
};

export default LoginPage;
