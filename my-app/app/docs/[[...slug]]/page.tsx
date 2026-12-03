import React from 'react';

const DynamicPageDocs = async ({
	params,
}: {
	params: Promise<{ slug: string }>;
}) => {
	const { slug } = await params;
	return <div>DynamicPageDocs {slug}</div>;
};

export default DynamicPageDocs;
