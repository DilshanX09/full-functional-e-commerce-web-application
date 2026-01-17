import React, { useEffect, useRef } from "react";
import ApexCharts from "apexcharts";

const CategoryStepAreaChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const categoryMap: Record<number, string> = {
      1: "Mixers",
      2: "Headphones",
      3: "Subwoofers",
      4: "Microphones",
      5: "Consoles",
      6: "Amplifiers",
    };

    const options = {
      series: [
        {
          name: "Top Selling Category",
          data: [1, 1, 2, 2, 3, 3, 4, 4, 5, 6, 6],
        },
      ],
      chart: {
        type: "area",
        height: 320,
        toolbar: { show: false },
        zoom: { enabled: false },
      },
      grid: {
        borderColor: "#E5E7EB",
        strokeDashArray: 4,
      },
      legend: {
        show: false,
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        width: 3,
        colors: ["#212121"],
      },
      markers: {
        size: 0,
      },
      xaxis: {
        categories: [
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        labels: {
          style: {
            fontSize: "12px",
            colors: "#9CA3AF",
            fontFamily: "Inter, sans-serif",
          },
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
      },
      yaxis: {
        min: 1,
        max: Object.keys(categoryMap).length,
        tickAmount: Object.keys(categoryMap).length - 1,
        labels: {
          formatter: (val: number) => categoryMap[Math.round(val)] || "",
          style: {
            fontSize: "12px",
            colors: "#9CA3AF",
            fontFamily: "Inter, sans-serif",
          },
        },
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.4,
          opacityTo: 0.05,
          stops: [0, 100],
        },
        colors: ["#212121"],
      },
      tooltip: {
        y: {
          formatter: (val: number) => categoryMap[Math.round(val)],
        },
      },
    };

    const chart = new ApexCharts(chartRef.current, options);
    chart.render();

    return () => chart.destroy();
  }, []);

  return <div ref={chartRef} />;
};

export default CategoryStepAreaChart;
