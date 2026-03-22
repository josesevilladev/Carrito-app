import { useContext } from "react";
import { FiltersContext } from "../FiltersContext";

export const useFilters = () => {
 const {filters, setFilters} = useContext(FiltersContext)

  const filterProducts = (products) => {
    return products.filter(product =>
      product.precio <= filters.maxPrice
    );
  };

  return { filters, setFilters, filterProducts };
};