import { EyeIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";

export default function AllSurvey() {
  return (
    <Link to="/survey/surveyId">
      <Card className="max-w-92">
        <CardHeader>
          <div className="flex flex-row justify-between items-center">
            <CardTitle>Sample Survey</CardTitle>
            <div className="flex flex-row text-xs gap-0.5">
              <EyeIcon size={17} /> 1600
            </div>
            <div className="flex flex-row text-xs gap-0.5">
              <UsersIcon size={17} /> 58
            </div>
          </div>

          <CardDescription className="line-clamp-2 min-h-10">
            This is a sample survey. Let's join to get Rewards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <img
            className="rounded-2xl"
            src={"https://avatars.githubusercontent.com/u/18018028?v=4"}
          />
        </CardContent>
        <CardFooter>
          <Button className="w-full">
            <Link to="/survey/surveyId">Join</Link>
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
