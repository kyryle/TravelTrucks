"use client";

import Image from "next/image";
import css from "./catalog.module.css";
import Catalog from "./catalogClientPage";
import { SubmitEvent, useState } from "react";

const initialFilters = {
  location: "",
  form: "alcove",
  engine: "diesel",
  transmission: "automatic",
};

export default function CatalogPage() {
  const [filterFormValues, setFilterFormValues] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedFilters(filterFormValues);
  };

  const handleReset = () => {
    console.log(filterFormValues);
    console.log(appliedFilters);
    setAppliedFilters(initialFilters);
    setFilterFormValues(initialFilters);
  };

  return (
    <section className={css.container}>
      <div className={css.wrapper}>
        <form className={css.formWrapper} onSubmit={handleSubmit}>
          <label className={`${css.inputWrapper} ${css.label}`}>
            Location
            <Image
              src="/map.svg"
              alt=""
              width={24}
              height={24}
              priority
              className={css.svgInput}
            />
            <input
              className={css.input}
              type="text"
              name="Location"
              value={filterFormValues.location}
              onChange={(e) =>
                setFilterFormValues({
                  ...filterFormValues,
                  location: e.target.value,
                })
              }
              placeholder="City"
            />
          </label>
          <div className={css.innerWrapper}>
            <h2 className={css.h2}>Filters</h2>
            <div className={css.label}>
              Camper form
              <div className={css.radioBox}>
                {["Alcove", "Panel_Van", "Integrated", "Semi_Integrated"].map(
                  (form) => (
                    <label key={form} className={css.innerLabel}>
                      <input
                        type="radio"
                        name="Camper form"
                        value={form}
                        checked={filterFormValues.form === form.toLowerCase()}
                        onChange={(e) =>
                          setFilterFormValues({
                            ...filterFormValues,
                            form: e.target.value.toLowerCase(),
                          })
                        }
                      />
                      {form.replace("_", " ")}
                    </label>
                  ),
                )}
              </div>
            </div>
            <div className={css.label}>
              Engine
              <div className={css.radioBox}>
                {["Diesel", "Petrol", "Hybrid", "Electric"].map((engine) => (
                  <label key={engine} className={css.innerLabel}>
                    <input
                      type="radio"
                      name="Engine"
                      value={engine}
                      checked={filterFormValues.engine === engine.toLowerCase()}
                      onChange={(e) =>
                        setFilterFormValues({
                          ...filterFormValues,
                          engine: e.target.value.toLowerCase(),
                        })
                      }
                    />
                    {engine}
                  </label>
                ))}
              </div>
            </div>
            <div className={css.label}>
              Transmission
              <div className={css.radioBox}>
                {["Automatic", "Manual"].map((transmission) => (
                  <label key={transmission} className={css.innerLabel}>
                    <input
                      type="radio"
                      name="Transmission"
                      value={transmission}
                      checked={filterFormValues.transmission === transmission.toLowerCase()}
                      onChange={(e) =>
                        setFilterFormValues({
                          ...filterFormValues,
                          transmission: e.target.value.toLowerCase(),
                        })
                      }
                    />
                    {transmission}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <button className={css.searchButton} type="submit">
            Search
          </button>
          <button
            className={css.clearButton}
            type="button"
            onClick={handleReset}
          >
            <Image
              src="/cross.svg"
              alt=""
              width={24}
              height={24}
              priority
              className={css.svgButton}
            />
            Clear filters
          </button>
        </form>
      </div>
      <Catalog filters={appliedFilters} />
    </section>
  );
}
