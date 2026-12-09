import { Button } from "~/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

import SurveyCard from "~/features/survey/components/survey-card";

export default function AllSurvey() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-extrabold">Live Surveys</h1>
        <span className="font-light"> Join the Surveys!</span>
      </div>
      {Array.from({ length: 10 }).map(() => (
        <SurveyCard />
      ))}
    </div>
  );
}
