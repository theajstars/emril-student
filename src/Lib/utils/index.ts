interface GeoLocationData {
  country: string;
  country_code: string;
  city?: string;
  region?: string;
  timezone?: string;
  currency: string;
}

export const detectUserCountry = async (): Promise<GeoLocationData | null> => {
  try {
    // Using ipapi.co (free tier available)
    const response = await fetch("https://ipapi.co/json/");
    const data = await response.json();

    return {
      country: data.country_name,
      country_code: data.country_code,
      city: data.city,
      region: data.region,
      timezone: data.timezone,
      currency: data.currency,
    };
  } catch (error) {
    console.error("Failed to detect country:", error);
    return null;
  }
};

// Alternative using ipinfo.io
export const detectUserCountryWithIpInfo =
  async (): Promise<GeoLocationData | null> => {
    try {
      const response = await fetch("https://ipinfo.io/json");
      const data = await response.json();

      return {
        country: data.country,
        country_code: data.country,
        city: data.city,
        region: data.region,
        timezone: data.timezone,
        currency: data.currency,
      };
    } catch (error) {
      console.error("Failed to detect country:", error);
      return null;
    }
  };

// Get country from browser language (fallback)
export const getCountryFromLanguage = (): string => {
  const language = navigator.language || navigator.languages?.[0] || "en-US";

  // Extract country code from language
  const countryCode = language.split("-")[1] || "US";

  // Map common country codes to names
  const countryMap: { [key: string]: string } = {
    US: "United States",
    GB: "United Kingdom",
    CA: "Canada",
    AU: "Australia",
    DE: "Germany",
    FR: "France",
    ES: "Spain",
    IT: "Italy",
    JP: "Japan",
    CN: "China",
    IN: "India",
    BR: "Brazil",
    MX: "Mexico",
    NG: "Nigeria",
    ZA: "South Africa",
    KE: "Kenya",
    GH: "Ghana",
    UG: "Uganda",
    TZ: "Tanzania",
    RW: "Rwanda",
  };

  return countryMap[countryCode] || "United States";
};

// Combined approach with fallback
export const getUserCountry = async (): Promise<string> => {
  // Try IP geolocation first
  const geoData = await detectUserCountry();
  if (geoData?.country) {
    return geoData.country;
  }

  // Fallback to browser language
  return getCountryFromLanguage();
};
