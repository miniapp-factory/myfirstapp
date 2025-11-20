"use client";

import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

export function QuizResult({ animal }: { animal: string }) {
  const imageSrc = `/${animal}.png`;
  const title = `You are most like a ${animal}!`;
  const description = `Discover why you share traits with a ${animal}.`;

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-2xl">{title}</h2>
      <img src={imageSrc} alt={animal} width={512} height={512} className="rounded-md" />
      <p>{description}</p>
      <Share text={`${title} ${url}`} />
      <Button onClick={() => window.location.reload()}>Retake Quiz</Button>
    </div>
  );
}
