"use client";

import Image from "next/image";
import css from "./camper.module.css";
import { fetchCampersById, fetchReviewsById } from "@/lib/api/clientApi";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function CamperClient() {
  const params = useParams<{ camperId: string }>();
  const id = params.camperId;

  const { data: camper, isLoading } = useQuery({
    queryKey: ["singleCamper", id],
    queryFn: () => fetchCampersById({ id }),
  });

  const { data: review } = useQuery({
    queryKey: ["review", id],
    queryFn: () => fetchReviewsById({ id }),
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <section className={css.container}>
      <div className={css.wrapper}>
        <div className={css.innerWrapper}>
          <div>
            {camper.gallery && (
              <Image
                src={camper.gallery[0].thumb}
                alt=""
                width={638}
                height={505}
                className={css.mainImage}
                loading="eager"
              />
            )}
            {camper.gallery && (
              <ul className={css.ul}>
                <li>
                  <Image
                    src={camper.gallery[0].thumb}
                    alt=""
                    width={136}
                    height={144}
                    className={css.smallImage}
                  />
                </li>
                <li>
                  <Image
                    src={camper.gallery[1].thumb}
                    alt=""
                    width={136}
                    height={144}
                    className={css.smallImage}
                  />
                </li>
                <li>
                  <Image
                    src={camper.gallery[2].thumb}
                    alt=""
                    width={136}
                    height={144}
                    className={css.smallImage}
                  />
                </li>
                <li>
                  <Image
                    src={camper.gallery[3].thumb}
                    alt=""
                    width={136}
                    height={144}
                    className={css.smallImage}
                  />
                </li>
              </ul>
            )}
          </div>
          <div className={css.outerWrapper}>
            <div className={css.borderWrapper}>
              <p className={css.catalogP}>{camper.name}</p>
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
              <p className={css.catalogP}>€{camper.price}</p>
              <p className={css.description}>{camper.description}</p>
            </div>
            <div className={css.borderWrapper}>
              <div className={css.vehicleWrapper}>
                <p className={css.catalogP}>Vehicle details</p>
                <div className={css.specs}>
                  <p className={css.spec}>{camper.transmission}</p>
                  <p className={css.spec}>{camper.amenities[0]}</p>
                  <p className={css.spec}>{camper.engine}</p>
                  <p className={css.spec}>{camper.amenities[1]}</p>
                  <p className={css.spec}>{camper.amenities[2]}</p>
                  <p className={css.spec}>{camper.form}</p>
                </div>
              </div>
              <div className={css.specsWrapper}>
                <div className={css.specWrapper}>
                  <p>Form</p>
                  <p>{camper.form}</p>
                </div>
                <div className={css.specWrapper}>
                  <p>Length</p>
                  <p>{camper.length}</p>
                </div>
                <div className={css.specWrapper}>
                  <p>Width</p>
                  <p>{camper.width}</p>
                </div>
                <div className={css.specWrapper}>
                  <p>Height</p>
                  <p>{camper.height}</p>
                </div>
                <div className={css.specWrapper}>
                  <p>Tank</p>
                  <p>{camper.tank}</p>
                </div>
                <div className={css.specWrapper}>
                  <p>Consumption</p>
                  <p>{camper.consumption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
