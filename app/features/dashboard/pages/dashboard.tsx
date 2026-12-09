import { DateTime } from "luxon";
import { supabase } from "~/postgres/supaclient";
import TrendCard from "../components/trend-card";
import { TrnedChart } from "../components/trend-chart";
import type { Route } from "./+types/dashboard";

const data = [
  { date: "2025-10-01", data: 186 },
  { date: "2025-10-02", data: 205 },
  { date: "2025-10-03", data: 178 },
  { date: "2025-10-04", data: 240 },
  { date: "2025-10-05", data: 215 },
  { date: "2025-10-06", data: 192 },
  { date: "2025-10-07", data: 268 },
  { date: "2025-10-08", data: 234 },
  { date: "2025-10-09", data: 287 },
  { date: "2025-10-10", data: 256 },
  { date: "2025-10-11", data: 310 },
  { date: "2025-10-12", data: 275 },
  { date: "2025-10-13", data: 295 },
  { date: "2025-10-14", data: 342 },
];

export const loader = async ({ request }: Route.LoaderArgs) => {
  await supabase.rpc("increment_daily_visitor", {
    day: DateTime.now().startOf("day").toISO({ includeOffset: false }),
  });

  const thisWeekStart = DateTime.now()
    .startOf("week")
    .toISO({ includeOffset: false });

  const thisWeekEnd = DateTime.now().toISO({
    includeOffset: false,
  });

  const lastWeekStart = DateTime.now()
    .startOf("week")
    .minus({ week: 1 })
    .toISO({ includeOffset: false });

  const { data: liveSurveyCount, error } = await supabase
    .from("daily_live_survey")
    .select("count, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
  }

  let formedLivedSurveyCount = [
    {
      date: "",
      data: 0,
    },
  ];

  if (liveSurveyCount) {
    formedLivedSurveyCount = liveSurveyCount.map((c) => {
      return {
        date: c.created_at ?? "",
        data: c.count ?? 0,
      };
    });
  }

  // getNumberData() 구현 후 주석 해제
  // const numberCard = await getNumberData(
  //   lastWeekStart,
  //   thisWeekStart,
  //   thisWeekEnd,
  // );

  return {
    // ...numberCard,
    formedLivedSurveyCount,
  };
};

export default function Dashboard({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="grid grid-cols-3 mt-10 gap-5 w-full">
        <TrendCard
          title={"Total Visitors"}
          value={"123,123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />

        <TrendCard
          title={"Live Surveys"}
          value={"123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />

        <TrendCard
          title={"Archived Surveys"}
          value={"123,123"}
          trendValue={"200%"}
          trendMessage={"Trending up"}
          periodMessage={"last 6 months"}
        />
      </div>

      <div className="grid grid-cols-2 mt-2 gap-5 w-full">
        <TrnedChart
          title={"Live Surveys"}
          description={"Daily live surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={loaderData.formedLivedSurveyCount}
        />

        <TrnedChart
          title={"Archived Surveys"}
          description={"Daily archived surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
      </div>
    </div>
  );
}
