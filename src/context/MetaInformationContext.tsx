/* eslint-disable react-refresh/only-export-components */

/*
 * this context used to load cities, provinces, and product conditions metadata
 * @types, City[], Province[], Condition[]
 * @fetchMetaInformation, function to fetch meta information from the server
 * @isLoading, boolean to indicate if the meta information is loading
 * @errors, string[] to store any errors that occur during fetching
 */
import React, { createContext } from "react";
import type {
  Brand,
  Category,
  City,
  Condition,
  Province,
} from "../types/MetaInformation.type";

interface MetaInformationContextProps {
  cities: City[];
  provinces: Province[];
  productConditions: Condition[];
  categories: Category[];
  brands: Brand[];
  isLoading: boolean;
  errors: string[];
  fetchMetaInformation: () => Promise<void>;
}

const MetaInformationContext = createContext<
  MetaInformationContextProps | undefined
>(undefined);

export const MetaInformationProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [cities, setCities] = React.useState<City[]>([]);
  const [provinces, setProvinces] = React.useState<Province[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [brands, setBrands] = React.useState<Brand[]>([]);
  const [productConditions, setProductConditions] = React.useState<Condition[]>(
    []
  );

  const [errors, setErrors] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const fetchMetaInformation = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await loadMetaInformation();
    } finally {
      setIsLoading(false);
    }
  };

  /*
   * Multiple fetch calls to load meta information, wrapped in individual functions.
   * load cities, provinces, product conditions in parallel.
   * -------------------------------------------------------------------------------------
   */
  const loadMetaInformation = async (): Promise<void> => {
    try {
      const [cities, provinces, metaData] = await Promise.all([
        fetch("/api/data/cities", {
      credentials: "include",  }).then((res) => res.json()),
        fetch("/api/data/provinces", {
      credentials: "include",  }).then((res) => res.json()),
        fetch("/api/products/meta-information", {
      credentials: "include",  }).then((res) => res.json()),
      ]);

      setCities(cities.cities);
      setProvinces(provinces.provinces);
      setProductConditions(metaData.conditions);
      setCategories(metaData.categories);
      setBrands(metaData.brands);
    } catch (error) {
      setErrors((prevErrors) => [
        ...prevErrors,
        "[ERROR]: Failed to load meta information",
      ]);
      console.error("[ERROR]: Failed to load meta information", error);
    }
  };

  return (
    <MetaInformationContext.Provider
      value={{
        cities,
        brands,
        provinces,
        categories,
        productConditions,
        isLoading,
        fetchMetaInformation,
        errors,
      }}
    >
      {children}
    </MetaInformationContext.Provider>
  );
};

export const useMetaInformation = (): MetaInformationContextProps => {
  const context = React.useContext(MetaInformationContext);
  if (!context)
    throw new Error(
      "useMetaInformation must be used within a MetaInformationProvider"
    );
  return context;
};
