
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ReportCategory, MockReportData } from '../types';

const mockReports: MockReportData[] = [
    { id: '1', category: ReportCategory.CRIME, description: '', location: 'Downtown', evidence: [], lat: 40.7128, lng: -74.0060 },
    { id: '2', category: ReportCategory.HARASSMENT, description: '', location: 'North District', evidence: [], lat: 40.7580, lng: -73.9855 },
    { id: '3', category: ReportCategory.HUMAN_RIGHTS, description: '', location: 'South Heights', evidence: [], lat: 40.6782, lng: -73.9442 },
    { id: '4', category: ReportCategory.CRIME, description: '', location: 'North District', evidence: [], lat: 40.7580, lng: -73.9855 },
    { id: '5', category: ReportCategory.DIGITAL_CONTENT, description: '', location: 'West End', evidence: [], lat: 40.7484, lng: -73.9857 },
    { id: '6', category: ReportCategory.CRIME, description: '', location: 'Downtown', evidence: [], lat: 40.7128, lng: -74.0060 },
    { id: '7', category: ReportCategory.HARASSMENT, description: '', location: 'Downtown', evidence: [], lat: 40.7128, lng: -74.0060 },
    { id: '8', category: ReportCategory.OTHER, description: '', location: 'East Village', evidence: [], lat: 40.7262, lng: -73.9814 },
    { id: '9', category: ReportCategory.CRIME, description: '', location: 'North District', evidence: [], lat: 40.7580, lng: -73.9855 },
];

const processDataForChart = () => {
    const dataByLocation: { [location: string]: { [category: string]: number } } = {};

    mockReports.forEach(report => {
        if (!dataByLocation[report.location]) {
            dataByLocation[report.location] = {};
        }
        dataByLocation[report.location][report.category] = (dataByLocation[report.location][report.category] || 0) + 1;
    });

    return Object.keys(dataByLocation).map(location => ({
        name: location,
        ...dataByLocation[location]
    }));
};

const MapView: React.FC = () => {
    const chartData = processDataForChart();
    const colors = {
        [ReportCategory.CRIME]: '#ef4444',
        [ReportCategory.HARASSMENT]: '#f97316',
        [ReportCategory.HUMAN_RIGHTS]: '#eab308',
        [ReportCategory.DIGITAL_CONTENT]: '#3b82f6',
        [ReportCategory.OTHER]: '#a855f7',
    };

    return (
        <div className="max-w-6xl mx-auto mt-8 p-6 bg-gray-800 rounded-lg shadow-xl border border-gray-700">
            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-white">Incident Hotspots</h1>
                <p className="text-gray-400 mt-2">Visualization of anonymous report density by region and category.</p>
            </div>
            <div className="h-96 w-full mt-8">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={chartData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        barCategoryGap={ '20%' }
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
                        <XAxis dataKey="name" stroke="#a0aec0" />
                        <YAxis stroke="#a0aec0" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1a202c', border: '1px solid #4a5568' }}
                            labelStyle={{ color: '#e2e8f0' }}
                        />
                        <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                        {Object.values(ReportCategory).map(cat => (
                           <Bar key={cat} dataKey={cat} stackId="a" fill={colors[cat]} />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </div>
             <div className="mt-8 p-4 bg-gray-900/50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-200 mb-2">Note on Data</h3>
                <p className="text-gray-400 text-sm">
                    This chart is generated from anonymized, aggregated report data for illustrative purposes. It helps identify regions where specific types of incidents are more frequently reported, enabling focused attention from journalists, NGOs, and legal entities. Actual locations are generalized to protect user anonymity.
                </p>
            </div>
        </div>
    );
};

export default MapView;
