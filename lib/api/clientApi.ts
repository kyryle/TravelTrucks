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

interface fetchCampersByIdProps {
  id: string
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

    return result.data;
};

export const fetchCampersById = async ({ id }: fetchCampersByIdProps) => {


    const result = await axios.get(`https://campers-api.goit.study/campers/${id}`);

    return result.data;
};

export const fetchReviewsById = async ({ id }: fetchCampersByIdProps) => {


    const result = await axios.get(`https://campers-api.goit.study/campers/${id}/reviews`);

    return result.data;
};