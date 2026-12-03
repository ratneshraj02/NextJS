import React from 'react';

const DynamicDocsPage = async ({
	params,
}: {
	params: Promise<{ slug: string }>;
}) => {
	const { slug } = await params;
	return <div>DynamicDocsPage {slug}</div>;
};

export default DynamicDocsPage;
