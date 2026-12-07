import { Bar } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import "./registerCharts";
import type { Stats } from "../../types/stats";
import { cssVar } from "../../utils/cssVar";
import { wrapLabel } from "../../utils/wrapLabel";

// Столбчатый график: средний результат по каждому блоку упражнений
export const BlockBarChart = ({ byBlock }: { byBlock: Stats["byBlock"] }) => {
  const accent = cssVar("--accent", "#1d6b4c");

  const data: ChartData<"bar"> = {
    // длинные названия блоков переносятся на несколько строк и больше не обрезаются
    labels: byBlock.map((b) => wrapLabel(b.block)),
    datasets: [
      {
        label: "Средний результат, %",
        data: byBlock.map((b) => b.averageScore),
        backgroundColor: accent,
        borderRadius: 8,
        barThickness: 26,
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
      y: { ticks: { font: { size: 12 } } },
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
    <div className="rt-chart rt-chart-tall">
      <Bar data={data} options={options} />
    </div>
  );
};
