import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/generated/HomePage";
import { NerpaFeature } from "@/components/sections/NerpaFeature";
import { HomeExtras } from "@/components/sections/sections";

function Home() {
  return (
    <>
      <HomePage />
      <NerpaFeature />
      <HomeExtras />
    </>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "UNERA | Universal Economic Reform Alliance" }] }),
  component: Home,
});
