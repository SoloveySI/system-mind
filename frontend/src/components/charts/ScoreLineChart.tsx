import { Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import "./registerCharts";
import type { Attempt } from "../../types/stats";
import { cssVar } from "../../utils/cssVar";

// Линейный график: результат каждой попытки по порядку
export const ScoreLineChart = ({ attempts }: { attempts: Attempt[] }) => {
  const accent = cssVar("--accent", "#1d6b4c");
  const soft = cssVar("--accent-soft", "#d8efc2");
  const radius = attempts.length > 12 ? 3 : 5; // при большом числе попыток точки мельче

  const data: ChartData<"line"> = {
    labels: attempts.map((_, i) => `${i + 1}`),
    datasets: [
      {
        label: "Результат, %",
        data: attempts.map((a) => a.score),
        borderColor: accent,
        backgroundColor: soft,
        pointBackgroundColor: accent,
        pointRadius: radius,
        pointHoverRadius: radius + 2,
        borderWidth: 3,
        fill: true,
        // «monotone» не даёт линии выходить за 0 и 100, как при обычном сглаживании
        cubicInterpolationMode: "monotone",
      },
    ],
  };

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { right: 12, top: 4 } },
    scales: {
      // верхняя граница 110, чтобы точки со 100% не обрезались; подпись выше 100 скрыта
      y: {
        min: 0,
        max: 110,
        ticks: {
          stepSize: 25,
          callback: (v) => (Number(v) <= 100 ? `${v}` : ""),
        },
        title: { display: true, text: "Результат, %" },
      },
      x: {
        ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10 },
        title: { display: true, text: "Номер попытки" },
      },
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
