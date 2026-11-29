import { Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import "./registerCharts";
import type { Attempt } from "../../types/stats";
import { cssVar } from "../../utils/cssVar";

// Линейный график: результат каждой попытки по порядку
export const ScoreLineChart = ({ attempts }: { attempts: Attempt[] }) => {
  const accent = cssVar("--accent", "#1f7a6d");
  const soft = cssVar("--accent-soft", "#d8eee7");

  const data: ChartData<"line"> = {
    labels: attempts.map((_, i) => `${i + 1}`),
    datasets: [
      {
        label: "Результат, %",
        data: attempts.map((a) => a.score),
        borderColor: accent,
        backgroundColor: soft,
        pointBackgroundColor: accent,
        pointRadius: 4,
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: { stepSize: 25 },
        title: { display: true, text: "Результат, %" },
      },
      x: { title: { display: true, text: "Номер попытки" } },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          title: (items) => attempts[items[0].dataIndex]?.title ?? "",
        },
      },
    },
  };

  return (
    <div className="rt-chart">
      <Line data={data} options={options} />
    </div>
  );
};
