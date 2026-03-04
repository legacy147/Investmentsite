import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, image, url = window.location.href }) => {
  const siteTitle = 'InvestPro - Smart Investment Solutions';
  const fullTitle = title ? `${title} | InvestPro` : siteTitle;
  const defaultImage = 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />
      
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO