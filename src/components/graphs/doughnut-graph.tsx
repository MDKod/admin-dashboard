"use client"

import { GraphData } from '@/types';
import { FC } from 'react';
import { Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';

interface Props {
	data: GraphData;
}

const options={
  plugins:{
    legend:{
      position:"bottom",
      labels:{usePointStyle:true,
        padding: 16,
      },
    },
  },
  responsive:true,
  cutout:85,
  maintainAspectRatio:false,
  layout: {
    padding: {
      bottom: 20, // legend'a boşluk açar (chart küçülmeden)
    },
  }, 

} as const;

const DoughnutGraph: FC<Props> = ({ data }) => {
  return (
    <div className="h-100 w-full ">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default DoughnutGraph;
