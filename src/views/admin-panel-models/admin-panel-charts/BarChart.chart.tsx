import React, { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';

const BarChart: React.FC = () => {

     const chartRef = useRef<HTMLDivElement>(null);

     useEffect(() => {
          if (chartRef.current) {
               const options = {
                    series: [{
                         name: 'Revenue',
                         data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
                    }],
                    chart: {
                         type: 'bar',
                         height: 340,
                         toolbar: {
                              show: false
                         },
                    },
                    grid: {
                         show: false,
                    },
                    legend: {
                         fontFamily: 'Inter, sans-serif',
                         fontSize: '14px',
                         fontWeight: 200,
                    },
                    plotOptions: {
                         bar: {
                              horizontal: false,
                              columnWidth: '80%',
                              borderRadius: 8,
                              borderRadiusApplication: 'center',

                         },
                    },
                    dataLabels: {
                         enabled: true,
                         style: {
                              fontSize: '12px',
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: '500',
                         }
                    },
                    stroke: {
                         show: false,
                         width: 0,
                         colors: ['transparent']
                    },
                    xaxis: {
                         categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                         labels: {
                              style: {
                                   fontSize: '13px',
                                   color: '#888888',
                                   fontFamily: 'Inter, sans-serif'
                              }
                         }
                    },
                    yaxis: {
                         show: false,
                    },
                    fill: {
                         opacity: 1,
                         colors : ['#212121']
                    },
                    tooltip: {
                         y: {
                              formatter: function (val: string) {
                                   return "$ " + val + " thousands"
                              }
                         }
                    }
               };

               const chart = new ApexCharts(chartRef.current, options);
               chart.render();

               return () => {
                    chart.destroy();
               };
          }
     }, []);

     return <div ref={chartRef} />;
};

export default BarChart;