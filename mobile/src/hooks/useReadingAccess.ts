import { useCallback, useEffect, useState } from 'react';
import { fetchReadingAccess, type ReadingAccessMap } from '../api/client';
import { useAuth } from '../auth/AuthContext';

export function useReadingAccess() {
  const { user } = useAuth();
  const [access, setAccess] = useState<ReadingAccessMap>({});
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) {
      setAccess({});
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const map = await fetchReadingAccess();
      setAccess(map);
    } catch {
      setAccess({});
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { access, loading, refresh };
}