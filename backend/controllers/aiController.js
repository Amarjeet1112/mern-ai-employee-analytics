import axios from 'axios';
import Employee from '../models/Employee.js';

// @desc    Generate AI recommendations for an employee
// @route   POST /api/ai/recommend
// @access  Private
export const generateRecommendations = async (req, res) => {
  try {
    const { employeeId } = req.body;
    let employeesData = [];

    // If a specific employeeId is provided, fetch just that employee
    if (employeeId) {
      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res.status(404).json({ message: 'Employee not found' });
      }
      employeesData.push(employee);
    } else {
      // Otherwise, fetch all employees for a batch analysis/ranking
      employeesData = await Employee.find({});
    }

    if (employeesData.length === 0) {
       return res.status(400).json({ message: 'No employees found to analyze' });
    }

    // Construct prompt based on single vs batch
    let prompt = '';
    
    if (employeesData.length === 1) {
      const emp = employeesData[0];
      prompt = `Analyze the following employee and provide a JSON response containing promotion recommendations, training suggestions, and areas for improvement.
      Employee Data:
      Name: ${emp.name}
      Department: ${emp.department}
      Skills: ${emp.skills.join(', ')}
      Performance Score: ${emp.performanceScore}/100
      Experience: ${emp.experience} years

      Format the response strictly as valid JSON:
      {
        "promotionSuggestion": "Yes/No - with brief reason",
        "improvementFeedback": "Specific feedback",
        "missingSkills": ["skill1", "skill2"],
        "overallSummary": "Brief summary"
      }`;
    } else {
      const empDataStr = employeesData.map(e => `Name: ${e.name}, Dept: ${e.department}, Score: ${e.performanceScore}, Exp: ${e.experience} yrs, Skills: ${e.skills.join(', ')}`).join('\n');
      prompt = `Analyze the following list of employees and provide a JSON response ranking the top 3 candidates for promotion and overall department insights.
      Employees:
      ${empDataStr}

      Format the response strictly as valid JSON:
      {
        "topCandidates": [
          {"name": "Candidate Name", "reason": "Brief reason"}
        ],
        "departmentInsights": "Brief insight on the skills and performance of the team",
        "recommendedTeamTrainings": ["training1", "training2"]
      }`;
    }

    // Call OpenRouter API (using a default model, e.g., google/gemini-2.5-pro or meta-llama/llama-3-70b-instruct)
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.5-pro',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000', // Required by OpenRouter
          'X-Title': 'Employee AI Analytics',
        },
      }
    );

    const aiContent = response.data.choices[0].message.content;
    
    // Parse the JSON string from AI response
    let parsedRecommendation;
    try {
      parsedRecommendation = JSON.parse(aiContent);
    } catch (parseError) {
       // Fallback if AI didn't return pure JSON
       const jsonMatch = aiContent.match(/\{[\s\S]*\}/);
       if (jsonMatch) {
         parsedRecommendation = JSON.parse(jsonMatch[0]);
       } else {
          return res.status(500).json({ message: 'Failed to parse AI response as JSON', raw: aiContent });
       }
    }

    res.json(parsedRecommendation);

  } catch (error) {
    console.error('AI Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to generate recommendations. Ensure OpenRouter API key is valid.' });
  }
};
