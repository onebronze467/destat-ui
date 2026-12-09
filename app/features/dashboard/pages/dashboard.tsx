import TrendCard from "../components/trend-card";
import { TrnedChart } from "../components/trend-chart";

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

export default function Dashboard() {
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
          description={"Dailt live surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />

        <TrnedChart
          title={"Archived Surveys"}
          description={"Dailt Archived surveys count"}
          trendMessage={""}
          periodMessage={""}
          chartData={data}
        />
      </div>
    </div>
  );
}
