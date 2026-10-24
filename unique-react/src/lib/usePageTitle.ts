import { useEffect } from 'react';

const SITE_NAME = 'Unique Facility Solutions';

export function usePageTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | End of Lease & Commercial Cleaning Adelaide`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
