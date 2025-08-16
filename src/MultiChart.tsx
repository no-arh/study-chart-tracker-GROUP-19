import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Line, Pie, Doughnut, Radar, PolarArea } from 'react-chartjs-2';
import './styles.css';

// Register required Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
);

type Props = {
  labels: string[];
  data: number[];
};

const MultiChart: React.FC<Props> = ({ labels, data }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Study Hours',
        data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
          'rgba(255, 159, 64, 0.6)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="chart-container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Other Chart Types</h2>
      <div className="grid-charts">
        <div>
          <h4>Line Chart</h4>
          <Line data={chartData} />
        </div>
        <div>
          <h4>Pie Chart</h4>
          <Pie data={chartData} />
        </div>
        <div>
          <h4>Doughnut Chart</h4>
          <Doughnut data={chartData} />
        </div>
        <div>
          <h4>Radar Chart</h4>
          <Radar data={chartData} />
        </div>
        <div>
          <h4>Polar Area Chart</h4>
          <PolarArea data={chartData} />
        </div>
      </div>
    </div>
  );
};

export default MultiChart;
