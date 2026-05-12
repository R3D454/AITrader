import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import AlpacaAccountInfo from "../components/AlpacaAccountInfo";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <Welcome />
      <div className="container mx-auto p-4 max-w-2xl">
        <AlpacaAccountInfo />
      </div>
    </>
  );
}
