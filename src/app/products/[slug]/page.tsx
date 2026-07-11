'use client';

import { useEffect } from 'react';

export default function ProductSlugPage({ params }: { params: { slug: string } }) {
  useEffect(() => {
    window.location.replace(`/?product=${params.slug}#products`);
  }, [params.slug]);

  return null;
}
