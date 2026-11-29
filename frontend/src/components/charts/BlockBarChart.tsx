import { Bar } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import "./registerCharts";
import type { Stats } from "../../types/stats";
import { cssVar } from "../../utils/cssVar";

// Столбчатый график: средний результат по каждому блоку упражнений
export const BlockBarChart = ({ byBlock }: { byBlock: Stats["byBlock"] }) => {
  const accent = cssVar("--accent", "#1f7a6d");

  const data: ChartData<"bar"> = {
    labels: byBlock.map((b) => b.block),
    datasets: [
      {
        label: "Средний результат, %",
        data: byBlock.map((b) => b.averageScore),
        backgroundColor: accent,
        borderRadius: 8,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 100,
        title: { display: true, text: "Средний результат, %" },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          afterLabel: (item) =>
            `Попыток: ${byBlock[item.dataIndex]?.attempts ?? 0}`,
        },
      },
    },
  };

  return (
    <div className="rt-chart">
      <Bar data={data} options={options} />
    </div>
  );
};
