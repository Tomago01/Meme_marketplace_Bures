import { useState, useEffect } from 'react';
import { fetchMemes } from '../api/memes'; // Importujeme fetchMemes

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T = unknown>(
  url: string, 
  options?: RequestInit
): FetchState<T> & { refetch: () => void } {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  const refetch = () => setTrigger(prev => prev + 1);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(url, options);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const json = await response.json();
        
        if (!ignore) {
          setData(json);
        }
      } catch (err: any) {
        if (!ignore) {
          setError(err.message || 'Nepodařilo se načíst data');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [url, trigger, options]);

  return { data, loading, error, refetch };
}

// Speciální hook pro memy - vrací UŽ ENHANCED MEMY
export function useFetchMemes() {
  const [memes, setMemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  const refetch = () => setTrigger(prev => prev + 1);

  useEffect(() => {
    let ignore = false;

    const loadMemes = async () => {
      try {
        if (!ignore) setLoading(true);
        
        const result = await fetchMemes();
        
        if (!ignore) {
          if (result.success) {
            setMemes(result.data);
            setError(null);
          } else {
            setError(result.error || 'Nepodařilo se načíst memy');
            setMemes([]);
          }
          setLoading(false);
        }
      } catch (err: any) {
        if (!ignore) {
          setError(err.message || 'Nepodařilo se načíst memy');
          setLoading(false);
        }
      }
    };

    loadMemes();

    return () => {
      ignore = true;
    };
  }, [trigger]);

  return {
    memes,
    loading,
    error,
    refetch
  };
}