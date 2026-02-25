import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from 'recharts';

interface RadarChartPKGProps {
    data?: { subject: string; score: number; fullMark: number }[];
}

const defaultData = [
    { subject: 'Pedagogik', score: 82, fullMark: 100 },
    { subject: 'Profesional', score: 75, fullMark: 100 },
    { subject: 'Sosial', score: 90, fullMark: 100 },
    { subject: 'Kepribadian', score: 88, fullMark: 100 },
];

export function RadarChartPKG({ data = defaultData }: RadarChartPKGProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Skor Penilaian Kinerja Guru</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                            <PolarGrid stroke="#E2E8F0" />
                            <PolarAngleAxis
                                dataKey="subject"
                                tick={{ fill: '#585858', fontSize: 13, fontFamily: 'Roboto' }}
                            />
                            <PolarRadiusAxis
                                angle={30}
                                domain={[0, 100]}
                                tick={{ fill: '#7D7D7D', fontSize: 11 }}
                            />
                            <Radar
                                name="Skor PKG"
                                dataKey="score"
                                stroke="#265F9C"
                                fill="#265F9C"
                                fillOpacity={0.2}
                                strokeWidth={2}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
