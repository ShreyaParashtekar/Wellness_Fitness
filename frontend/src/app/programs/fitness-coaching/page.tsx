import type { Metadata } from "next";
import React from "react";
import { ProgramDetailView } from "@/components/programs/ProgramDetailView";

export const metadata: Metadata = {
  title: "Fitness Coaching",
  description: "Personalized home or gym fitness, strength, and mobility coaching for real schedules.",
};

export default function FitnessCoachingPage() {
  return (
    <ProgramDetailView
      eyebrow="Fitness & Strength"
      title="Fitness Coaching"
      subtitle="Build functional strength, joint mobility, posture, and daily stamina with realistic routines tailored to your home or gym setup."
      imageUrl="/images/program-fitness.jpg"
      duration="8–12 Weeks (Configurable)"
      benefits={[
        "Customized 20–45 minute home or gym movement schedules",
        "Core stability, posture care, and joint-friendly progressions",
        "Accountability check-ins to help consistency stick",
        "Aligned nutrition hydration tips for workout recovery",
      ]}
      whoIsItFor={[
        "Exercise Beginners",
        "Desk-Bound Professionals",
        "Stamina & Mobility Seekers",
      ]}
      weeklyStructure={[
        "Week 1: Movement comfort screening and realistic weekly schedule",
        "Weeks 2–4: Foundational mobility, posture, and bodyweight mechanics",
        "Weeks 5–8: Progressive resistance and cardiovascular endurance",
        "Weeks 9–12: Confident independent routine mastery",
      ]}
      leadSourceCode="program-fitness-coaching"
      defaultGoal="FitnessImprovement"
      programSlug="fitness-and-strength"
    />
  );
}
