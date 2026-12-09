import { SendIcon, User2Icon } from "lucide-react";
import { Form } from "react-router";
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
import MessageBubble from "../components/message-bubble";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/survey";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { SURVEY_ABI } from "../constant";
import { useEffect, useState } from "react";

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const answers = Object.fromEntries(formData);
  console.log(Object.values(answers).map((str) => Number(str)));
};

interface Questions {
  question: string;
  options: string[];
}

const questions: Questions[] = [
  {
    question: "현재 대학생활에 얼마나 만족하시나요?",
    options: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
  },
  {
    question: "하루 평균 공부 시간은 얼마나 되나요?",
    options: ["1시간 미만", "1~2시간", "2~3시간", "3~4시간", "4시간 이상"],
  },
  {
    question: "하루 평균 수면 시간은 얼마나 되나요?",
    options: ["5시간 미만", "5~6시간", "6~7시간", "7~8시간", "8시간 이상"],
  },
  {
    question: "현재 전공에 얼마나 만족하시나요?",
    options: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
  },
  {
    question: "주로 어디에서 공부하시나요?",
    options: ["집", "학교 도서관", "카페", "스터디카페", "기타"],
  },
  {
    question: "가장 선호하는 강의 방식은 무엇인가요?",
    options: ["대면 강의", "온라인 강의", "혼합형 강의", "프로젝트 중심 강의"],
  },
  {
    question: "현재 가장 큰 고민은 무엇인가요?",
    options: ["학업", "취업 및 진로", "경제적 문제", "인간관계", "기타"],
  },
  {
    question: "졸업 후 어떤 진로를 희망하시나요?",
    options: [
      "대기업",
      "중소·중견기업",
      "공기업",
      "대학원 진학",
      "창업",
      "미정",
    ],
  },
];

export default function Survey({ params }: Route.ComponentProps) {
  const { data: surveyData } = useReadContract({
    address: params.surveyId as `0x{string}`,
    abi: SURVEY_ABI,
    functionName: "getQuestions",
    args: [],
  });
  const { data: title } = useReadContract({
    address: params.surveyId as `0x{string}`,
    abi: SURVEY_ABI,
    functionName: "title",
    args: [],
  });
  const { data: description } = useReadContract({
    address: params.surveyId as `0x{string}`,
    abi: SURVEY_ABI,
    functionName: "description",
    args: [],
  });

  const { writeContract } = useWriteContract();
  const { address } = useAccount();

  const submitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
    if (!address) {
      alert("Please connect wallet before submiting answer");
      return;
    }
    const formData = new FormData(e.currentTarget);
    const answers: number[] = [];
    for (const value of formData.values()) {
      answers.push(Number(value));
    }
    writeContract({
      address: params.surveyId as `0x{string}`,
      abi: SURVEY_ABI,
      functionName: "submitAnswer",
      args: [
        {
          respondent: address,
          answers,
        },
      ],
    });
  };

  const { data: answers } = useReadContract({
    address: params.surveyId as `0x{string}`,
    abi: SURVEY_ABI,
    functionName: "getAnswers",
    args: [],
  });
  const { data: target } = useReadContract({
    address: params.surveyId as `0x{string}`,
    abi: SURVEY_ABI,
    functionName: "targetNumber",
    args: [],
  });

  const [counts, setCounts] = useState<Number[][]>([]);
  const [isAnswered, setIsAnswered] = useState(false);

  const countAnswers = () => {
    if (!target) return;
    return surveyData?.map((q, i) => {
      const count = Array.from({ length: q.options.length }).fill(
        0,
      ) as number[];
      answers?.map((answer) => count[answer.answers[i]]++);
      return count.map((n) => (n / Number(target)) * 100);
    });
  };

  useEffect(() => {
    if (!answers || !surveyData || !address) {
      return;
    }
    for (const answer of answers) {
      if (answer.respondent === address) {
        setCounts(countAnswers() || []);
        setIsAnswered(true);
        return;
      }
    }
  }, [answers, address, target]);
  return (
    <div className="grid grid-cols-3 w-screen gap-3">
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>

        {isAnswered ? (
          <CardContent className="overflow-y-auto h-[70vh]">
            <h1 className="font-semibold text-xl pb-3">Survey Progress</h1>
            <div className="gap-5 grid grid-cols-2">
              {counts &&
                surveyData?.map((q, i) => (
                  <div className="flex flex-col">
                    <h1 className="font-bold text-sm pb-2">{q.question}</h1>
                    <div className="flex flex-col pl-2 gap-1">
                      {q.options.map((o, j) => (
                        <div className="flex flex-row justify-center items-center relative">
                          <div className="left-2 absolute text-xs font-semibold">
                            {o}
                          </div>
                          <div className="w-full bg-gray-200 h-5 rounded-full">
                            <div
                              className="bg-blue-400 h-5 rounded-full"
                              style={{ width: `${counts[i]?.[j] ?? 0}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        ) : (
          <CardContent>
            <Form onSubmit={submitAnswer} className="grid grid-cols-2">
              {surveyData?.map((q, i) => (
                <div className="flex flex-col">
                  <span className="mt-5 mb-1">{q.question}</span>
                  {q.options.map((o, j) => (
                    <label className="flex items-center gap-1">
                      <Input
                        type="radio"
                        name={i.toString()}
                        value={j.toString()}
                        className="hidden peer"
                      ></Input>
                      <span className="w-4 h-4 rounded-full border-2 peer-checked:bg-primary"></span>
                      <span className="font-semibold">{o}</span>
                    </label>
                  ))}
                </div>
              ))}

              <Button type="submit" className="w-full mt-3">
                Submit
              </Button>
            </Form>
          </CardContent>
        )}
      </Card>

      <Card className="col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle>Live Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 overflow-y-auto h-[70vh] ">
          {Array.from({ length: 20 }).map((_, i) => (
            <MessageBubble sender={i % 2 == 0} />
          ))}
        </CardContent>
        <CardFooter className="w-full">
          <Form className="flex flex-row items-center relative w-full">
            <input
              type="text"
              placeholder="type a message..."
              className="boarder-1 w-full h-8 rounded-2xl px-2 text-xs"
            />
            <Button className="flex flex-row items-center justify-center w-6 h-6 absolute right-2">
              <SendIcon />
            </Button>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
