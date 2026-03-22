import { useState } from "react";
import { FiltersContext } from "./FiltersContext";

export function FiltersProvider({children}){
    const [filters, setFilters]= useState(
        {
    maxPrice: 500
  }

    )
    return(
        <FiltersContext.Provider value={{filters, setFilters}}>
    {children}
  </FiltersContext.Provider>
    )
}