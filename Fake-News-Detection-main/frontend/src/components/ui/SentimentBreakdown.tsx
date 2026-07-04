import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

interface SentimentBreakdownProps {
  polarity: number;
  subjectivity: number;
  label: string;
}

const SentimentBreakdown = ({ polarity, subjectivity, label }: SentimentBreakdownProps) => {
  // Normalize and prepare data for the pie chart
  // Polarity: -1 to 1 -> we show Positive, Negative, Neutral
  // Subjectivity: 0 to 1 -> we show Objectivity vs Subjectivity
  
  const polarityData = [
    { name: 'Positive', value: polarity > 0 ? Math.abs(polarity) : 0, color: '#10b981' }, // Emerald
    { name: 'Neutral', value: parityToNeutral(polarity), color: '#6366f1' }, // Indigo
    { name: 'Negative', value: polarity < 0 ? Math.abs(polarity) : 0, color: '#f43f5e' }, // Rose
  ];

  const subjectivityData = [
    { name: 'Subjective', value: subjectivity, color: '#8b5cf6' }, // Violet
    { name: 'Objective', value: 1 - subjectivity, color: '#475569' }, // Slate
  ];

  function parityToNeutral(poly: number) {
    const val = 1 - Math.abs(poly);
    return val < 0 ? 0 : val;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="flex flex-col items-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-slate-400 mb-4">Tone Balance</p>
        <div className="h-40 w-full relative">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Pie
                data={polarityData}
                innerRadius={35}
                outerRadius={55}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {polarityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className={`mt-2 text-sm font-semibold ${polarity > 0 ? 'text-emerald-400' : polarity < 0 ? 'text-rose-400' : 'text-indigo-400'}`}>
          {label} Tone
        </p>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-slate-400 mb-4">Subjectivity</p>
        <div className="h-40 w-full relative">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Pie
                data={subjectivityData}
                innerRadius={35}
                outerRadius={55}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {subjectivityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-sm font-semibold text-violet-400">
          {(subjectivity * 100).toFixed(0)}% Opinion-based
        </p>
      </div>
    </div>
  );
};

export default SentimentBreakdown;
