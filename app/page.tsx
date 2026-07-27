import type { Metadata } from "next";
import { NeuralLabsLanding } from "@/components/neural-labs/neural-labs-landing";

export const metadata: Metadata = {
  title: "NEURAL_LABS | Portfolio",
};

export default function Home() {
  return <NeuralLabsLanding />;
}
