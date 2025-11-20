"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { QuizResult } from "./quiz-result";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Option = {
  label: string;
  animal: string;
};

type Question = {
  text: string;
  options: Option[];
};

const questions: Question[] = [
  {
    text: "What is your favorite activity?",
    options: [
      { label: "Chasing mice", animal: "cat" },
      { label: "Playing fetch", animal: "dog" },
      { label: "Hunting in the woods", animal: "fox" },
      { label: "Nibbling on seeds", animal: "hamster" },
      { label: "Racing in the field", animal: "horse" },
    ],
  },
  {
    text: "Which environment do you prefer?",
    options: [
      { label: "A cozy home", animal: "cat" },
      { label: "A big backyard", animal: "dog" },
      { label: "A forest", animal: "fox" },
      { label: "A small cage", animal: "hamster" },
      { label: "A pasture", animal: "horse" },
    ],
  },
  {
    text: "What is your personality like?",
    options: [
      { label: "Independent", animal: "cat" },
      { label: "Friendly", animal: "dog" },
      { label: "Clever", animal: "fox" },
      { label: "Curious", animal: "hamster" },
      { label: "Strong", animal: "horse" },
    ],
  },
  {
    text: "How do you like to spend your day?",
    options: [
      { label: "Sleeping", animal: "cat" },
      { label: "Playing with toys", animal: "dog" },
      { label: "Exploring", animal: "fox" },
      { label: "Running around", animal: "hamster" },
      { label: "Running fast", animal: "horse" },
    ],
  },
  {
    text: "What is your favorite food?",
    options: [
      { label: "Fish", animal: "cat" },
      { label: "Bones", animal: "dog" },
      { label: "Insects", animal: "fox" },
      { label: "Seeds", animal: "hamster" },
      { label: "Grass", animal: "horse" },
    ],
  },
];

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const shuffledOptions = useMemo(() => shuffleArray(questions[current].options), [current]);

  const handleSelect = (animal: string) => {
    setAnswers((prev) => [...prev, animal]);
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      setShowResult(true);
    }
  };

  const resultAnimal = answers.reduce((acc, animal) => {
    acc[animal] = (acc[animal] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const winner = Object.entries(resultAnimal).reduce(
    (max, [animal, count]) => (count > max[1] ? [animal, count] : max),
    ["", 0] as [string, number]
  )[0];

  if (showResult) {
    return <QuizResult animal={winner} />;
  }

  return (
    <div className="w-full max-w-md">
      <h2 className="text-xl mb-4">{questions[current].text}</h2>
      <div className="flex flex-col gap-2">
        {shuffledOptions.map((opt) => (
          <Button key={opt.label} onClick={() => handleSelect(opt.animal)} variant="outline">
            {opt.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
