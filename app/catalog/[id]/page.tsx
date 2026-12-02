import { Suspense } from "react";
import CamperClient from "./camper.Client";

export default async function CamperId() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CamperClient />
    </Suspense>
  );
}
