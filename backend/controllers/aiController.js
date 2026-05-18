import axios from 'axios';
import Employee from '../models/Employee.js';

// @desc    Generate AI recommendations for an employee
// @route   POST /api/ai/recommend
// @access  Private
export const generateRecommendations = async (req, res) => {
  try {
    const { employeeId } = req.body;
    let employeesData = [];

    // Fetch employee data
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

    // Construct prompt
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

      Format the response strictly as valid JSON with the following keys:
      "promotionSuggestion" (string), "improvementFeedback" (string), "missingSkills" (array of strings), "overallSummary" (string).`;
    } else {
      const empDataStr = employeesData.map(e => `Name: ${e.name}, Dept: ${e.department}, Score: ${e.performanceScore}, Exp: ${e.experience} yrs, Skills: ${e.skills.join(', ')}`).join('\n');
      prompt = `Analyze the following list of employees and provide a JSON response ranking the top 3 candidates for promotion and overall department insights.
      Employees:
      ${empDataStr}

      Format the response strictly as valid JSON with the following keys:
      "topCandidates" (array of objects with "name" and "reason"), "departmentInsights" (string), "recommendedTeamTrainings" (array of strings).`;
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: OPENROUTER_API_KEY is not defined in environment variables.");
    }

    try {
      // Call OpenRouter API
      console.log('Sending request to OpenRouter API...');
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'google/gemini-2.5-pro',
          messages: [{ role: 'user', content: prompt }]
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://mern-ai-employee-analytics-coh603kd2-amarjeet1112s-projects.vercel.app', // Actual Vercel URL
            'X-Title': 'Employee AI Analytics'
          },
          timeout: 15000 // Add a timeout to prevent hanging requests
        }
      );

      const aiContent = response.data.choices[0].message.content;
      console.log("Raw AI Response received:", aiContent);
      
      // Parse JSON from response
      let parsedRecommendation;
      try {
        const jsonMatch = aiContent.match(/\{[\s\S]*\}/);
        parsedRecommendation = JSON.parse(jsonMatch ? jsonMatch[0] : aiContent);
      } catch (parseError) {
         console.error("Failed to parse JSON from AI response:", parseError);
         throw new Error("Invalid JSON format from AI");
      }

      return res.json(parsedRecommendation);

    } catch (apiError) {
      console.error('OpenRouter API Error:', apiError.response?.data || apiError.message);
      
      // Fallback response if AI API fails
      console.log('Providing fallback response due to AI failure.');
      const fallbackResponse = employeesData.length === 1 
        ? {
            promotionSuggestion: "Unable to determine via AI at this time. Please review manually.",
            improvementFeedback: "AI services are currently unavailable to provide specific feedback.",
            missingSkills: ["General Skill Updates"],
            overallSummary: "Fallback summary: Review performance metrics manually."
          }
        : {
            topCandidates: employeesData.sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 3).map(e => ({ name: e.name, reason: `Top performer based on raw score of ${e.performanceScore} (AI fallback).` })),
            departmentInsights: "AI insights unavailable. Displaying standard top performers based on database metrics.",
            recommendedTeamTrainings: ["General Soft Skills", "Technical Refreshers"]
          };
      
      return res.json(fallbackResponse);
    }
  } catch (error) {
    console.error('Server Error in AI Controller:', error);
    res.status(500).json({ message: 'Internal Server Error during AI generation.' });
  }
};
