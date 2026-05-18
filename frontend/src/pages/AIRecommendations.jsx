import { useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { FaRobot, FaMagic, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const AIRecommendations = () => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateInsights = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/ai/recommend', {});
      setInsights(data);
      toast.success('AI Insights generated successfully!');
    } catch (error) {
      toast.error('Failed to generate insights. Check API keys.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-100 flex items-center gap-2">
            <FaRobot className="text-primary-500" /> AI Workforce Insights
          </h1>
          <p className="text-sm text-gray-400 mt-1">Generate deep learning recommendations for promotions and team growth.</p>
        </div>
        <button 
          onClick={generateInsights}
          disabled={loading}
          className="btn-primary flex items-center gap-2 bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-500 hover:to-purple-500"
        >
          {loading ? (
             <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          ) : (
            <><FaMagic /> Generate Insights</>
          )}
        </button>
      </div>

      {!insights && !loading && (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center border-dashed border-2 border-dark-700">
          <FaRobot className="text-6xl text-gray-600 mb-4" />
          <h3 className="text-xl font-medium text-gray-300">No Insights Generated Yet</h3>
          <p className="text-gray-500 mt-2 max-w-md">Click the button above to analyze your entire employee database and generate smart recommendations.</p>
        </div>
      )}

      {insights && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          
          {/* Top Candidates */}
          <div className="glass-panel p-6 border-t-4 border-t-primary-500">
            <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
              <FaStar className="text-yellow-500" /> Top Promotion Candidates
            </h3>
            <div className="space-y-4">
              {insights.topCandidates?.map((candidate, idx) => (
                <div key={idx} className="bg-dark-900/50 p-4 rounded-lg border border-dark-700">
                  <h4 className="font-bold text-primary-400">{candidate.name}</h4>
                  <p className="text-sm text-gray-300 mt-1">{candidate.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Department Insights */}
            <div className="glass-panel p-6 border-t-4 border-t-purple-500">
              <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> Overall Department Insights
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {insights.departmentInsights}
              </p>
            </div>

            {/* Recommended Trainings */}
            <div className="glass-panel p-6 border-t-4 border-t-yellow-500">
              <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                <FaExclamationTriangle className="text-yellow-500" /> Recommended Trainings
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                {insights.recommendedTeamTrainings?.map((training, idx) => (
                  <li key={idx} className="bg-dark-900/50 px-3 py-2 rounded border border-dark-700">{training}</li>
                ))}
              </ul>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
};

// Quick fix for missing FaStar import above
import { FaStar } from 'react-icons/fa';

export default AIRecommendations;
