import { useReadContract } from "wagmi";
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
import { SURVEY_ABI, SURVEY_FACTORY, SURVEY_FACTORY_ABI } from "../constant";
import { useEffect, useState } from "react";
import { createPublicClient, getContract, http } from "viem";
import { hardhat } from "viem/chains";

interface SurveyMeta {
  title: string;
  description: string;
  count: number;
  view: number | null;
  image: string | null;
  address: string;
}

export default function AllSurvey() {
  const [surveys, setSurveys] = useState<SurveyMeta[]>([]);

  const onChainLoader = async () => {
    const client = createPublicClient({
      chain: hardhat,
      transport: http(),
    });
    const surveyFactoryContract = getContract({
      address: SURVEY_FACTORY,
      abi: SURVEY_FACTORY_ABI,
      client,
    });

    const surveys = await surveyFactoryContract.read.getSurveys();
    console.log("Survey addresses:", surveys);

    const surveyMetadata = await Promise.all(
      surveys.map(async (surveyAddress) => {
        const surveyContract = getContract({
          address: surveyAddress,
          abi: SURVEY_ABI,
          client,
        });
        const title = await surveyContract.read.title();
        const description = await surveyContract.read.description();
        const answers = await surveyContract.read.getAnswers();
        return {
          title,
          description,
          count: answers.length,
          view: null,
          image: null,
          address: surveyAddress,
        };
      }),
    );
    console.log("Survey metadata:", surveyMetadata);
    return surveyMetadata;
  };

  const offChainLoader = async (): Promise<SurveyMeta[]> => {
    return [
      {
        title: "New Survey",
        description: "override test",
        count: 10,
        view: 1600,
        image: "https://avatars.githubusercontent.com/u/18018028?v=",
        address: "",
      },
    ];
  };

  useEffect(() => {
    const onChainData = async () => {
      const timout = await new Promise((resolve) => setTimeout(resolve, 5000));
      const onChainSurveys = await onChainLoader();
      setSurveys(onChainSurveys);
    };
    onChainData();

    const offChainData = async () => {
      const offChainSurveys = await offChainLoader();
      setSurveys(offChainSurveys);
    };
    offChainData();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-extrabold">Live Surveys</h1>
        <span className="font-light"> Join the Surveys!</span>
      </div>
      {surveys.map((survey) => (
        <SurveyCard
          title={survey.title}
          description={survey.description}
          view={1600}
          count={survey.count}
          image={"https://avatars.githubusercontent.com/u/18018028?v="}
          address={survey.address}
        />
      ))}
    </div>
  );
}
