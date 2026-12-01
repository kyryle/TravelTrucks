import axios from "axios";

interface FetchCampersParams {
  page: number;
  filters?: {
    location?: string;
    form?: string;
    engine?: string;
    transmission?: string;
  }; 
}

export const fetchCampers = async ({ page, filters = {} }: FetchCampersParams) => {

  const cleanFilters = Object.fromEntries(Object.entries(filters).filter(([_, value]) => Boolean(value)))

    const result = await axios.get("https://campers-api.goit.study/campers", {
      params: {
        page,
        perPage: 4,
        ...cleanFilters
      },
    });
    console.log(result);

    return result.data;
};
