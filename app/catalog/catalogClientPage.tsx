"use client";

import Image from "next/image";
import css from "./catalog.module.css";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchCampers } from "@/lib/api/clientApi";
import Link from "next/link";

type Camper = {
  id: string;
  coverImage: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  engine: "diesel" | "petrol" | "hybrid" | "electric";
  transmission: "automatic" | "manual";
  form: "alcove" | "panel_van" | "integrated" | "semi_integrated";
  totalReviews: number;
};

interface CatalogProps {
  filters: {
    location: string;
    form: string;
    engine: string;
    transmission: string;
  };
}

export default function Catalog({ filters }: CatalogProps) {
  const { data, fetchNextPage, hasNextPage, isLoading, isError } =
    useInfiniteQuery({
      queryKey: ["Campers", filters],
      queryFn: ({ pageParam = 1 }) => fetchCampers({ page: pageParam, filters }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, allPages, lastPageParam) => {
        if (lastPageParam < lastPage.totalPages) {
          return lastPageParam + 1;
        }
        return undefined;
      },
    });

  if (isLoading) {
    return <p>Campers are loading...</p>;
  }
  if (isError) {
    return <p>Error have occured</p>;
  }

  const LoadMore = async () => {
    await fetchNextPage();
  };

  return (
    <div className={css.catalogOuterWrapper}>
      <ul className={css.catalogInnerWrapper}>
        {data?.pages
          .flatMap((page) => page?.campers ?? [])
          .map((camper: Camper, index: number) => (
            <li key={camper.id} className={css.li}>
              <div>
                <Image
                  src={camper.coverImage}
                  alt={camper.name}
                  width={219}
                  height={240}
                  priority={index < 2}
                  className={css.image}
                />
              </div>
              <div className={css.content}>
                <div className={css.nameAndPrice}>
                  <p className={css.catalogP}>{camper.name}</p>
                  <p className={css.catalogP}>€{camper.price}</p>
                </div>
                <div className={css.ratingAndLocation}>
                  <p className={css.svgGap}>
                    <Image
                      src="/star.svg"
                      alt=""
                      width={16}
                      height={16}
                      priority
                      className={css.svgRating}
                    />
                    {camper.rating}({camper.totalReviews} Reviews)
                  </p>
                  <p className={css.svgGap}>
                    <Image
                      src="/map.svg"
                      alt=""
                      width={16}
                      height={16}
                      priority
                      className={css.svgLocation}
                    />
                    {camper.location}
                  </p>
                </div>
                <p className={css.description}>{camper.description}</p>
                <div className={css.specs}>
                  <p className={css.spec}>
                    <Image
                      src="/engine.svg"
                      alt=""
                      width={16}
                      height={16}
                      priority
                      className={css.svgLocation}
                    />
                    {camper.engine}
                  </p>
                  <p className={css.spec}>
                    <Image
                      src="/transmission.svg"
                      alt=""
                      width={16}
                      height={16}
                      priority
                      className={css.svgLocation}
                    />
                    {camper.transmission}
                  </p>
                  <p className={css.spec}>
                    <Image
                      src="/form.svg"
                      alt=""
                      width={16}
                      height={16}
                      priority
                      className={css.svgLocation}
                    />
                    {camper.form}
                  </p>
                </div>
                <Link
                  href={`/catalog/${camper.id}`}
                  className={css.showMoreButton}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Show more
                </Link>
              </div>
            </li>
          ))}
      </ul>
      {hasNextPage && (
        <button className={css.loadMoreButton} onClick={LoadMore}>
          Load more
        </button>
      )}
    </div>
  );
}
