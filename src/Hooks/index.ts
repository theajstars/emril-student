import { useState, useEffect } from "react";
import { detectUserCountry, getCountryFromLanguage } from "../Lib/utils";

interface UseCountryDetectionReturn {
  country: string | null;
  countryCode: string | null;
  currency: string | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useCountryDetection = (): UseCountryDetectionReturn => {
  const [country, setCountry] = useState<string | null>(null);
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currency, setCurrency] = useState<string | null>(null);
  const detectCountry = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Try IP geolocation first
      const geoData = await detectUserCountry();

      if (geoData) {
        setCountry(geoData.country);
        setCountryCode(geoData.country_code);
        setCurrency(geoData.currency);
      } else {
        // Fallback to browser language
        const fallbackCountry = getCountryFromLanguage();
        setCountry(fallbackCountry);
        setCountryCode("US"); // Default fallback
      }
    } catch (err) {
      setError("Failed to detect country");
      // Fallback to browser language
      const fallbackCountry = getCountryFromLanguage();
      setCountry(fallbackCountry);
      setCountryCode("US");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    detectCountry();
  }, []);

  const refetch = async () => {
    await detectCountry();
  };

  return {
    country,
    countryCode,
    currency,
    isLoading,
    error,
    refetch,
  };
};
