import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const LineChart = ({ coinHistory, currentPrice, coinName }) => {
  const history = coinHistory?.data?.history ?? [];
  const chartData = {
    labels: history.map(({ timestamp }) =>
      new Date(Number(timestamp) * 1000).toLocaleDateString()
    ),
    datasets: [
      {
        label: `${coinName} price (USD)`,
        data: history.map(({ price }) => Number(price)),
        borderColor: '#0071bd',
        pointRadius: 0,
      },
    ],
  };

  return (
    <div>
      <p>{coinName} current price: ${currentPrice}</p>
      <Line data={chartData} />
    </div>
  );
};

export default LineChart;
