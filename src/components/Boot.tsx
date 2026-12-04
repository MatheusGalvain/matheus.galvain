'use client';
import { useEffect } from 'react';

/**
 * Development only: `next dev` loads the interactive layer through React.
 * The production build (`npm run build`) removes React from the static pages and loads /js/entry.js directly,
 * since nothing on the page needs hydration (see scripts/postbuild.mjs).
 */
export default function Boot() {
  useEffect(() => {
    import('@/engine/entry');
  }, []);
  return null;
}
