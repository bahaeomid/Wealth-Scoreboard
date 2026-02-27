import React, { useState, useRef, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const WealthScoreboard = () => {
  // Color palette for dynamic dimensions (rotates for unlimited dimensions)
  const COLOR_PALETTE = [
    '#667eea', // Purple (Personal Development)
    '#48bb78', // Green (Career Development)
    '#ed8936', // Orange (Health & Wellness)
    '#f56565', // Red (Wealth & Money)
    '#9f7aea', // Lavender
    '#38b2ac', // Teal
    '#f6ad55', // Amber
    '#fc8181', // Pink
    '#4299e1', // Blue
    '#48bb78'  // Secondary Green
  ];

  // Dimension definitions (based on imported CSV - your custom questions)
  const DIMENSIONS = {
    'Personal Development': {
      color: '#667eea',
      questions: [
        {
          id: 'q_personal_development_1',
          text: 'Did you maintain consistent habits of reading, writing, reflection, or synthesis?',
          type: 'slider'
        },
        {
          id: 'q_personal_development_2',
          text: 'How well are you meeting your current year objectives?',
          type: 'slider'
        },
        {
          id: 'q_personal_development_3',
          text: 'Are your relationships meaningfully contributing to your Personal Development?',
          type: 'slider'
        },
        {
          id: 'q_personal_development_4',
          text: 'Since last time, is your thinking and communication clearer and more structured? are you more confident, eloquent and coherent? Are you embodying self-mastery?',
          type: 'slider'
        }
      ],
      windowLogic: (age) => {
        if (age >= 35 && age <= 60) return {
          status: 'peak',
          label: 'Peak Leverage Window',
          insight: 'Mental wealth peaks 40-50 for major life decisions. Emotional intelligence and wisdom are at their highest. Use this for career pivots, values alignment, and deep personal work.'
        };
        if (age < 35) return {
          status: 'building',
          label: 'Foundation Phase',
          insight: 'Building identity, experimenting with ideas, forming worldview. Growth investments now compound for decades.'
        };
        return {
          status: 'building',
          label: 'Wisdom Phase',
          insight: 'Crystallized intelligence peaks 65-70. Insights bring peace but won\'t reshape life arc. Focus on transmission and meaning-making.'
        };
      },
      goal: '[PLACEHOLDER] Define your goal for Personal Development',
      antiGoal: '[PLACEHOLDER] Define what you want to avoid',
      razor: '[PLACEHOLDER] Define your decision filter'
    },
    'Career Development': {
      color: '#48bb78',
      questions: [
        {
          id: 'q_career_development_1',
          text: 'Do you feel excited by your career trajectory, or merely comfortable? (Comfort without growth = warning sign)',
          type: 'slider'
        },
        {
          id: 'q_career_development_2',
          text: 'Since last time, How well did you increase your career optionality? (Multiple income paths, transferable skills, network depth.)',
          type: 'slider'
        },
        {
          id: 'q_career_development_3',
          text: 'If you lost your current role tomorrow, how confident are you that you could recover within 3-6 months?',
          type: 'slider'
        },
        {
          id: 'q_career_development_4',
          text: 'Since last time, Are you objectively harder to replace? (Skills, judgment, scope, or leverage — not just tenure)',
          type: 'slider'
        }
      ],
      windowLogic: (age) => {
        if (age >= 25 && age <= 35) return {
          status: 'peak',
          label: 'Peak Time Utility Window',
          insight: 'Peak window for time wealth (autonomy + energy). Career leverage + skill-building are highest ROI now. This is THE window before mid-life constraints hit.'
        };
        if (age < 25) return {
          status: 'building',
          label: 'Foundation Phase',
          insight: 'Build career capital aggressively. High potential time but lower autonomy. Exploration and skill-stacking are primary goals.'
        };
        if (age > 35 && age <= 55) return {
          status: 'constraint',
          label: 'Time Famine Period',
          insight: 'Peak career + family obligations create maximum time constraints. You have wisdom and resources but least time. Ruthless prioritization required.'
        };
        if (age > 55 && age <= 65) return {
          status: 'building',
          label: 'Recovery Phase',
          insight: 'Time partially recovers as obligations decrease. Leverage accumulated expertise. Consider mentoring, advisory roles, or passion projects.'
        };
        return {
          status: 'maintenance',
          label: 'Transition Phase',
          insight: 'Shift toward meaningful contribution over pure advancement. Time available but energy declining.'
        };
      },
      goal: '[PLACEHOLDER] Define your goal for Career Development',
      antiGoal: '[PLACEHOLDER] Define what you want to avoid',
      razor: '[PLACEHOLDER] Define your decision filter'
    },
    'Health & Wellness': {
      color: '#ed8936',
      questions: [
        {
          id: 'q_health___wellness_1',
          text: 'If next year were equally demanding, would your current health habits sustain and even improve?',
          type: 'slider'
        },
        {
          id: 'q_health___wellness_2',
          text: 'How consistent was your training since last time? How well did you progress?',
          type: 'slider'
        },
        {
          id: 'q_health___wellness_3',
          text: 'Did you consistently sleep well, and feel a high level of energy and recovery?',
          type: 'slider'
        },
        {
          id: 'q_health___wellness_4',
          text: 'How consistent have you incorporated non-training activity in your daily life?',
          type: 'slider'
        }
      ],
      windowLogic: (age) => {
        if (age <= 35) return {
          status: 'peak',
          label: 'Peak Investment Window',
          insight: 'Physical capacity peaks ~30. Critical compounding window—health investments now yield decades of returns. Every year of neglect is harder to recover. Don\'t defer.'
        };
        if (age > 35 && age <= 50) return {
          status: 'building',
          label: 'Maintenance Critical',
          insight: 'Decline begins (0.3-0.6%/year initially). Can be slowed dramatically with consistency. Consistency > intensity. Protect your baseline now or regret it at 60.'
        };
        if (age > 50 && age <= 65) return {
          status: 'constraint',
          label: 'Accelerated Decline',
          insight: 'Decline accelerates (2-2.5%/year). What you built before 50 determines your floor. Focus: mobility, strength, avoiding injury.'
        };
        return {
          status: 'constraint',
          label: 'Preservation Mode',
          insight: 'Health becomes primary constraint on everything else. Focus: maintaining independence, mobility, quality of life. Prevention >> recovery.'
        };
      },
      goal: '[PLACEHOLDER] Define your goal for Health & Wellness',
      antiGoal: '[PLACEHOLDER] Define what you want to avoid',
      razor: '[PLACEHOLDER] Define your decision filter'
    },
    'Wealth & Money': {
      color: '#f56565',
      questions: [
        {
          id: 'q_wealth___money_1',
          text: 'If your income dropped suddenly, how well could you maintain your current lifestyle without panic or major disruptions?',
          type: 'slider'
        },
        {
          id: 'q_wealth___money_2',
          text: 'Do you feel you\'re maintaining a good balance between spending for the Now and saving for the Future?',
          type: 'slider'
        },
        {
          id: 'q_wealth___money_3',
          text: 'Are your savings/investment system simple, effortless, and adaptable to changes?',
          type: 'slider'
        },
        {
          id: 'q_wealth___money_4',
          text: 'Since last time, is your financial anxiety lower and feeling more secure?',
          type: 'slider'
        }
      ],
      windowLogic: (age) => {
        if (age >= 25 && age <= 40) return {
          status: 'peak',
          label: 'Peak Earning Growth Window',
          insight: 'Typical income growth is fastest 25-40 (7-10%/year), slowing to 2-3%/year after 40. Compounding at 8%/year means every $100 saved now = $2,172 at 65. This is THE window for aggressive wealth building.'
        };
        if (age < 25) return {
          status: 'building',
          label: 'Foundation Phase',
          insight: 'Income is low but expenses can be too. Prioritize: avoid bad debt, build emergency fund, learn high-income skills. Time > money at this stage.'
        };
        if (age > 40 && age <= 55) return {
          status: 'building',
          label: 'Peak Earning Plateau',
          insight: 'Income plateaus but expenses often peak (kids, mortgages). Critical to maintain savings discipline. Every $100 saved now = $466 at 65. Still valuable but less leverage than 25-40.'
        };
        if (age > 55 && age <= 65) return {
          status: 'constraint',
          label: 'Pre-Retirement Window',
          insight: 'Last chance for aggressive savings. Catch-up contributions available. Focus: maximize final years of income, clarify retirement needs, de-risk portfolio gradually.'
        };
        return {
          status: 'maintenance',
          label: 'Distribution Phase',
          insight: 'Wealth accumulation complete. Focus: tax-efficient withdrawals, legacy planning, managing longevity risk. Time to enjoy what you built.'
        };
      },
      goal: '[PLACEHOLDER] Define your goal for Wealth & Money',
      antiGoal: '[PLACEHOLDER] Define what you want to avoid',
      razor: '[PLACEHOLDER] Define your decision filter'
    }
  };

  // State
  const [age, setAge] = useState(37);
  const [scores, setScores] = useState({});
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showHistoryList, setShowHistoryList] = useState(true);
  const [showDataHistory, setShowDataHistory] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false); // For JSON import success
  const [visibleDimensions, setVisibleDimensions] = useState(() => {
    const initial = {};
    Object.keys(DIMENSIONS).forEach(dim => initial[dim] = true);
    initial['Overall Portfolio'] = true;
    return initial;
  });
  const [customQuestions, setCustomQuestions] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showMappingDialog, setShowMappingDialog] = useState(false);
  const [proposedMappings, setProposedMappings] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [showDimensionChangeWarning, setShowDimensionChangeWarning] = useState(false);
  const [dimensionChangeAction, setDimensionChangeAction] = useState(null); // Stores imported questions

  // Update visibleDimensions when customQuestions change
  useEffect(() => {
    if (customQuestions) {
      setVisibleDimensions(prev => {
        const newVisible = { 'Overall Portfolio': prev['Overall Portfolio'] !== undefined ? prev['Overall Portfolio'] : true };
        Object.keys(customQuestions).forEach(dim => {
          // Preserve existing visibility state if dimension was already there
          newVisible[dim] = prev[dim] !== undefined ? prev[dim] : true;
        });
        return newVisible;
      });
    }
  }, [customQuestions]);
  const fileInputRef = useRef(null);
  const csvInputRef = useRef(null);
  
  // Load custom questions from localStorage on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('lifeCompassCustomQuestions');
      if (saved) {
        setCustomQuestions(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading custom questions:', error);
    }
  }, []);
  
  // Save custom questions to localStorage whenever they change
  React.useEffect(() => {
    try {
      if (customQuestions) {
        localStorage.setItem('lifeCompassCustomQuestions', JSON.stringify(customQuestions));
      } else {
        localStorage.removeItem('lifeCompassCustomQuestions');
      }
    } catch (error) {
      console.error('Error saving custom questions:', error);
    }
  }, [customQuestions]);
  
  // Use custom questions if available, otherwise use default DIMENSIONS
  const activeDimensions = customQuestions || DIMENSIONS;


  // Score calculation
  const calculateDimensionScore = (dimension) => {
    if (!activeDimensions[dimension]) return 10; // Safety check
    const questions = activeDimensions[dimension].questions;
    if (!questions || questions.length === 0) return 10; // Safety check
    
    let total = 0;
    let count = 0;
    questions.forEach(q => {
      const score = scores[q.id];
      // Treat undefined as default value of 10 for sliders, 0 for metrics
      const defaultValue = q.type === 'slider' ? 10 : 0;
      const actualScore = score !== undefined ? score : defaultValue;
      total += actualScore;
      count++;
    });
    return count > 0 ? total / count : 10;
  };

  const calculateOverallScore = () => {
    const dimensionScores = Object.keys(activeDimensions).map(dim => calculateDimensionScore(dim));
    return dimensionScores.reduce((a, b) => a + b, 0) / dimensionScores.length;
  };

  const getScoreStatus = (score) => {
    if (score >= 15) return { status: 'thriving', label: 'Thriving', color: '#48bb78' };
    if (score >= 13) return { status: 'solid', label: 'Solid', color: '#ed8936' };
    return { status: 'needs-attention', label: 'Needs Attention', color: '#f56565' };
  };
  
  // Helper: Calculate dimension score from a history entry (works with any question structure)
  const calculateHistoryDimensionScore = (entry, dimensionName) => {
    const scores = [];
    
    // Normalize dimension name: lowercase, remove special chars, collapse multiple underscores
    const normalize = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
    const dimensionSlug = normalize(dimensionName);
    
    // Extract scores for this dimension based on question ID patterns
    Object.keys(entry.scores).forEach(qId => {
      const qIdNormalized = normalize(qId);
      
      // Match if question ID contains the dimension slug
      // Works with: "Health & Wellness" matching "health", "healthwellness", "health_wellness"
      if (qIdNormalized.includes(dimensionSlug)) {
        scores.push(entry.scores[qId]);
      }
    });
    
    // Return average or null if no data for this dimension
    return scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  };
  
  // Helper: Calculate overall score from a history entry
  const calculateHistoryOverallScore = (entry) => {
    // If entry already has overallScore stored, use it
    if (entry.overallScore !== undefined) return entry.overallScore;
    
    // Otherwise calculate from dimension scores
    const dimensionScores = Object.keys(activeDimensions)
      .map(dim => calculateHistoryDimensionScore(entry, dim))
      .filter(score => score !== null);
    
    return dimensionScores.length > 0 
      ? dimensionScores.reduce((a, b) => a + b, 0) / dimensionScores.length 
      : 10;
  };

  // Helper: Calculate similarity between two dimension names (for history mapping)
  const calculateDimensionSimilarity = (dim1, dim2) => {
    const normalize = (str) => str.toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2); // Ignore short words
    
    const tokens1 = normalize(dim1);
    const tokens2 = normalize(dim2);
    
    let matches = 0;
    tokens1.forEach(t1 => {
      if (tokens2.some(t2 => t2.includes(t1) || t1.includes(t2))) {
        matches++;
      }
    });
    
    return matches / Math.max(tokens1.length, tokens2.length, 1);
  };

  // Save assessment
  const saveAssessment = () => {
    const timestamp = new Date().toISOString();
    const today = timestamp.split('T')[0];
    
    // Build complete scores including defaults for untouched questions
    const completeScores = {};
    Object.keys(activeDimensions).forEach(dim => {
      activeDimensions[dim].questions.forEach(q => {
        // Use actual score if exists, otherwise use default (10 for sliders, 0 for metrics)
        completeScores[q.id] = scores[q.id] !== undefined 
          ? scores[q.id] 
          : (q.type === 'slider' ? 10 : 0);
      });
    });
    
    // Calculate overall score for this assessment
    const dimensionScores = Object.keys(activeDimensions).map(dim => {
      const questions = activeDimensions[dim].questions;
      let total = 0;
      let count = 0;
      questions.forEach(q => {
        total += completeScores[q.id];
        count++;
      });
      return count > 0 ? total / count : 10;
    });
    const overallScore = dimensionScores.reduce((a, b) => a + b, 0) / dimensionScores.length;
    
    const snapshot = { 
      date: timestamp,
      age,
      scores: completeScores,
      overallScore // Store overall score
    };
    
    const todayIndex = history.findIndex(e => e.date.startsWith(today));
    if (todayIndex >= 0) {
      setHistory(prev => prev.map((entry, idx) => 
        idx === todayIndex ? snapshot : entry
      ));
    } else {
      setHistory(prev => [...prev, snapshot]);
    }
    
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  // Export/Import functions
  const exportData = () => {
    const dataToExport = {
      age,
      // scores removed - not used on import, history has complete data
      history,
      customQuestions,
      exportDate: new Date().toISOString()
    };
    const dataStr = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wealth-scoreboard-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportHTML = () => {
    const overallScore = calculateOverallScore();
    const overallStatus = getScoreStatus(overallScore);
    const dimensionScores = Object.keys(activeDimensions).map(dim => ({
      name: dim,
      score: calculateDimensionScore(dim),
      color: activeDimensions[dim].color,
      status: getScoreStatus(calculateDimensionScore(dim))
    }));
    
    // Get the most recent entry's age, or current age if no history
    const mostRecentAge = history.length > 0 ? history[history.length - 1].age : age;
    
    // Build trend charts HTML separately to avoid template literal nesting
    let trendsHTML = '';
    if (history.length > 0) {
      const displayHistory = history.slice(-10);
      trendsHTML = '<div class="section"><h2>Trend Charts</h2>';
      
      Object.keys(activeDimensions).forEach(dim => {
        const dimData = activeDimensions[dim];
        const allPoints = displayHistory.map((entry, i) => {
          const score = calculateHistoryDimensionScore(entry, dim);
          const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
          const y = score !== null ? 200 - score * 8 : null;
          return { 
            x, 
            y, 
            score, 
            hasData: score !== null,
            date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) 
          };
        });
        
        const points = allPoints.filter(p => p.hasData);
        
        if (points.length === 0) return;
        
        let pathData = '';
        points.forEach((p, i) => {
          pathData += (i === 0 ? 'M' : 'L') + ' ' + p.x + ' ' + p.y + ' ';
        });
        
        trendsHTML += '<div class="chart-container">';
        trendsHTML += '<div class="chart-title" style="color: ' + dimData.color + '">' + dim + '</div>';
        trendsHTML += '<svg viewBox="0 0 800 250" style="width: 100%; height: auto;">';
        
        // Grid lines
        [0, 5, 10, 15, 20].forEach(val => {
          const yPos = 200 - val * 8;
          trendsHTML += '<line x1="60" y1="' + yPos + '" x2="760" y2="' + yPos + '" stroke="#e2e8f0" stroke-width="1" />';
          trendsHTML += '<text x="45" y="' + (yPos + 5) + '" fill="#718096" font-size="11" text-anchor="end">' + val + '</text>';
        });
        
        // X-axis labels
        points.forEach(p => {
          trendsHTML += '<text x="' + p.x + '" y="225" fill="#718096" font-size="10" text-anchor="middle">' + p.date + '</text>';
        });
        
        // Line
        trendsHTML += '<path d="' + pathData + '" fill="none" stroke="' + dimData.color + '" stroke-width="2.5" stroke-linecap="round" />';
        
        // Points with value labels
        points.forEach(p => {
          trendsHTML += '<circle cx="' + p.x + '" cy="' + p.y + '" r="5" fill="' + dimData.color + '" stroke="white" stroke-width="2" />';
          trendsHTML += '<text x="' + p.x + '" y="' + (p.y - 10) + '" fill="' + dimData.color + '" font-size="11" font-weight="600" text-anchor="middle">' + p.score.toFixed(1) + '</text>';
        });
        
        trendsHTML += '</svg></div>';
      });
      
      // Add Overall Portfolio chart
      trendsHTML += '<div class="chart-container">';
      trendsHTML += '<div class="chart-title" style="color: #2d3748; font-weight: 700;">Overall Portfolio Score</div>';
      trendsHTML += '<svg viewBox="0 0 800 250" style="width: 100%; height: auto;">';
      
      // Grid lines
      [0, 5, 10, 15, 20].forEach(val => {
        const yPos = 200 - val * 8;
        trendsHTML += '<line x1="60" y1="' + yPos + '" x2="760" y2="' + yPos + '" stroke="#e2e8f0" stroke-width="1" />';
        trendsHTML += '<text x="45" y="' + (yPos + 5) + '" fill="#718096" font-size="12" text-anchor="end">' + val + '</text>';
      });
      
      // X-axis labels and overall score line
      const overallPoints = displayHistory.map((entry, i) => {
        const score = calculateHistoryOverallScore(entry);
        const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
        const y = 200 - score * 8;
        const date = new Date(entry.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        return { x, y, score, date };
      });
      
      // X-axis labels
      overallPoints.forEach((p, i) => {
        trendsHTML += '<text x="' + p.x + '" y="230" fill="#718096" font-size="11" text-anchor="middle">' + p.date + '</text>';
      });
      
      // Build path for overall score
      let overallPath = '';
      overallPoints.forEach((p, i) => {
        overallPath += (i === 0 ? 'M' : 'L') + ' ' + p.x + ' ' + p.y + ' ';
      });
      
      trendsHTML += '<path d="' + overallPath + '" fill="none" stroke="#2d3748" stroke-width="2.5" stroke-dasharray="5,5" stroke-linecap="round" opacity="0.8" />';
      
      // Data points with value labels
      overallPoints.forEach(p => {
        trendsHTML += '<circle cx="' + p.x + '" cy="' + p.y + '" r="5" fill="#2d3748" stroke="white" stroke-width="2" opacity="0.8" />';
        trendsHTML += '<text x="' + p.x + '" y="' + (p.y - 10) + '" fill="#2d3748" font-size="11" font-weight="600" text-anchor="middle">' + p.score.toFixed(1) + '</text>';
        trendsHTML += '<circle cx="' + p.x + '" cy="' + p.y + '" r="3" fill="white" />';
      });
      
      trendsHTML += '</svg>';
      trendsHTML += '</div>';
      
      trendsHTML += '<p style="color: #718096; font-size: 0.85em; font-style: italic; margin-top: 20px; text-align: left;">Data shown for the last 10 assessments only. Where data points are missing, it\'s because dimension structures changed over time and historical data wasn\'t carried forward.</p>';
      
      trendsHTML += '</div>';
    }

    // Build radar chart SVG - match Overview tab style
    let radarHTML = '<svg viewBox="0 0 400 400" style="width: 350px; height: 350px; margin: 0 auto; display: block;">';
    
    // Grid circles
    [0, 5, 10, 15, 20].forEach(val => {
      const r = (val / 20) * 120;
      radarHTML += '<circle cx="200" cy="200" r="' + r + '" fill="none" stroke="#e2e8f0" stroke-width="1" />';
    });
    
    // Calculate radar points
    const radarPoints = [];
    const numDimensions = dimensionScores.length;
    dimensionScores.forEach((ds, i) => {
      const angle = (i * 2 * Math.PI / numDimensions) - Math.PI / 2;
      const radius = (ds.score / 20) * 120;
      const x = 200 + radius * Math.cos(angle);
      const y = 200 + radius * Math.sin(angle);
      radarPoints.push({ x: x, y: y, angle: angle, ds: ds });
    });
    
    // Build radar path
    let radarPath = '';
    radarPoints.forEach((p, i) => {
      radarPath += (i === 0 ? 'M' : 'L') + ' ' + p.x + ' ' + p.y + ' ';
    });
    radarPath += 'Z';
    
    radarHTML += '<path d="' + radarPath + '" fill="#667eea" fill-opacity="0.6" stroke="#667eea" stroke-width="2" />';
    
    // Add points and labels with proper spacing
    radarPoints.forEach(p => {
      const angleDeg = (p.angle * 180 / Math.PI) + 90;
      let labelRadius = 150;
      let dx = 0, dy = 0;
      
      if (angleDeg >= -90 && angleDeg <= 90) {
        dx = 15;
      } else {
        dx = -15;
      }
      
      if (angleDeg > -45 && angleDeg < 45) {
        dy = -15;
      } else if (angleDeg > 135 || angleDeg < -135) {
        dy = 15;
      }
      
      const labelX = 200 + labelRadius * Math.cos(p.angle) + dx;
      const labelY = 200 + labelRadius * Math.sin(p.angle) + dy;
      
      // Determine dot color based on score
      let dotColor;
      if (p.ds.score >= 15) {
        dotColor = '#48bb78';
      } else if (p.ds.score >= 13) {
        dotColor = '#ed8936';
      } else {
        dotColor = '#f56565';
      }
      
      radarHTML += '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="' + dotColor + '" stroke="white" stroke-width="1.5" />';
      radarHTML += '<text x="' + labelX + '" y="' + labelY + '" text-anchor="middle" fill="#4a5568" font-size="11" font-weight="500">' + p.ds.name + '</text>';
    });
    
    radarHTML += '</svg>';

    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Wealth Scoreboard Full Report - ${new Date().toLocaleDateString()}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 1000px; margin: 40px auto; padding: 20px; background: #f7fafc; }
    .header { text-align: center; margin-bottom: 40px; padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px; }
    .header h1 { margin: 0; font-size: 2.5em; }
    .header .date { margin-top: 10px; opacity: 0.9; }
    
    .score-card { background: linear-gradient(135deg, ${overallStatus.color} 0%, ${overallStatus.color}dd 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px; }
    .score-card .score { font-size: 3em; font-weight: bold; margin: 10px 0; }
    .score-card .label { font-size: 1.2em; opacity: 0.9; }
    
    .dimensions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 30px; }
    .dimension-card { background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); text-align: center; }
    .dimension-card h3 { margin: 0 0 8px 0; font-size: 0.9em; color: #718096; font-weight: 500; }
    .dimension-score { font-size: 2em; font-weight: bold; }
    
    .section { background: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .section h2 { color: #2d3748; margin: 0 0 20px 0; padding-bottom: 15px; border-bottom: 3px solid #667eea; }
    .section h3 { color: #2d3748; margin: 20px 0 15px 0; font-size: 1.3em; }
    
    .question-item { margin-bottom: 20px; padding: 15px; background: #f7fafc; border-radius: 8px; border-left: 4px solid #667eea; }
    .question-text { font-weight: 600; color: #2d3748; margin-bottom: 8px; }
    .question-answer { color: #4a5568; font-size: 1.1em; }
    .question-subtext { color: #718096; font-size: 0.85em; font-style: italic; margin-top: 4px; }
    
    .chart-container { background: #f7fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
    .chart-title { font-weight: 600; color: #2d3748; margin-bottom: 15px; font-size: 1.1em; text-align: center; }
    
    .window-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px; }
    .window-card { background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); border-left: 4px solid; }
    .window-card h4 { margin: 0 0 8px 0; color: #2d3748; font-size: 1em; }
    .window-insight { color: #4a5568; line-height: 1.5; margin: 0; font-size: 0.9em; }
    
    .footer { text-align: center; margin-top: 40px; padding: 20px; color: #718096; font-size: 0.9em; border-top: 2px solid #e2e8f0; }
    
    @media print {
      body { background: white; }
      .section { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>Wealth Scoreboard - Full Report</h1>
    <div class="date">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} • Age ${mostRecentAge}</div>
  </div>

  <div class="section">
    <h2>Window Awareness (Age ${mostRecentAge})</h2>
    <div class="window-grid">
      ${Object.keys(activeDimensions).map(dim => {
        const window = activeDimensions[dim].windowLogic(mostRecentAge);
        return `
          <div class="window-card" style="border-color: ${activeDimensions[dim].color}">
            <h4 style="color: ${activeDimensions[dim].color}">${dim} - ${window.label}</h4>
            <div class="window-insight">${window.insight}</div>
          </div>
        `;
      }).join('')}
    </div>
  </div>

  <div class="section">
    <h2>Portfolio Health & Dimension Scores</h2>
    
    <div class="score-card" style="margin-bottom: 30px;">
      <div class="label">Overall Portfolio Health</div>
      <div class="score">${overallScore.toFixed(1)}<span style="font-size: 0.5em">/20</span></div>
      <div class="label">${overallStatus.label}</div>
    </div>
    
    <div style="text-align: center; margin-bottom: 30px;">
      ${radarHTML}
    </div>
    
    <div class="dimensions">
      ${dimensionScores.map(ds => `
        <div class="dimension-card">
          <h3>${ds.name}</h3>
          <div class="dimension-score" style="color: ${ds.color}">${ds.score.toFixed(1)}</div>
        </div>
    `).join('')}
    </div>
  </div>

  <div class="section">
    <h2>Current Assessment Answers</h2>
    ${Object.keys(activeDimensions).map(dim => {
      const dimData = activeDimensions[dim];
      return `
        <h3 style="color: ${dimData.color}; border-left: 4px solid ${dimData.color}; padding-left: 15px;">${dim}</h3>
        ${dimData.questions.map(q => {
          const answer = scores[q.id];
          const displayAnswer = answer !== undefined ? answer : (q.type === 'slider' ? 10 : 0);
          return `
            <div class="question-item">
              <div class="question-text">${q.text}</div>
              <div class="question-answer"><strong>${displayAnswer}</strong> ${q.type === 'slider' ? '/ 20' : (q.unit || '')}</div>
              ${q.subtext ? `<div class="question-subtext">${q.subtext}</div>` : ''}
            </div>
          `;
        }).join('')}
      `;
    }).join('')}
  </div>

  ${trendsHTML}

  <div class="footer">
    <div>Generated by Wealth Scoreboard</div>
    <div style="margin-top: 5px;">${new Date().toISOString()}</div>
    <div style="margin-top: 10px; font-size: 0.85em;">Based on <a href="https://www.notion.so/Life-Compass-30164bc18fb28096adffcf13be8d552f" style="color: #667eea;">Life Compass</a> page on Notion</div>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wealth-scoreboard-full-report-${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result);
        
        // Detect dimension changes and propose mappings
        const oldDimensions = new Set();
        data.history?.forEach(entry => {
          Object.keys(entry.scores).forEach(qId => {
            // Extract dimension from question ID
            // Format: q_dimension_name_1 or old format: pd_q1, cd_growth, etc.
            const match = qId.match(/^q_(.+?)_\d+$/) || qId.match(/^([a-z_]+?)_/);
            if (match) {
              let dimSlug = match[1];
              // Convert slug to Title Case: personal_development -> Personal Development
              dimSlug = dimSlug
                .replace(/_+/g, ' ')  // Replace underscores with spaces
                .replace(/\s+/g, ' ')  // Collapse multiple spaces
                .split(' ')
                .filter(w => w.length > 0)
                .map(w => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' ')
                .replace(/ And /g, ' & ')  // Convert "And" to "&"
                .trim();
              oldDimensions.add(dimSlug);
            }
          });
        });
        
        const newDimensions = Object.keys(data.customQuestions || customQuestions || DIMENSIONS);
        const mappings = [];
        
        oldDimensions.forEach(oldDim => {
          let bestMatch = null;
          let bestScore = 0;
          
          newDimensions.forEach(newDim => {
            const score = calculateDimensionSimilarity(oldDim, newDim);
            if (score >= 0.5 && score > bestScore) {
              bestScore = score;
              bestMatch = newDim;
            }
          });
          
          // Include ALL old dimensions (matched or not) with enabled flag
          mappings.push({ 
            from: oldDim, 
            to: bestMatch, 
            score: bestScore,
            enabled: bestMatch !== null // Enable by default if matched
          });
        });
        
        if (data.history?.length > 0 && oldDimensions.size > 0) {
          // Always show mapping dialog when history exists
          setProposedMappings(mappings);
          setPendingImport(data);
          setShowMappingDialog(true);
        } else {
          // No history, import directly
          applyImport(data);
        }
        
        // Reset file input
        if (fileInputRef.current) fileInputRef.current.value = '';
        
      } catch (error) {
        console.error(error);
        alert('Error importing file: ' + error.message);
      }
    };
    reader.readAsText(file);
  };
  
  // Helper: Apply import without mapping
  const applyImport = (data, skipMapping = false) => {
    if (data.age !== undefined) setAge(Number(data.age));
    if (data.history) setHistory(data.history);
    
    // Note: We DO NOT import customQuestions from JSON
    // Dimension structure is managed via CSV import only
    // This prevents accidental overwrites and maintains clean separation:
    // - JSON = historical data only
    // - CSV = dimension/question structure
    
    setScores({});
    setShowImportSuccess(true);
  };
  
  // Helper: Apply import with dimension mapping
  const applyImportWithMapping = (data, mappings) => {
    // Filter to only enabled mappings
    const enabledMappings = mappings.filter(m => m.enabled && m.to !== null);
    
    const remappedHistory = data.history.map(entry => {
      const newScores = {};
      
      Object.keys(entry.scores).forEach(qId => {
        // Extract dimension using same logic as detection
        const match = qId.match(/^q_(.+?)_(\d+)$/) || qId.match(/^([a-z_]+?)_/);
        if (match) {
          let oldDimSlug = match[1];
          const qNum = match[2] || '1'; // Default to 1 if no number found
          
          // Normalize to Title Case
          oldDimSlug = oldDimSlug
            .replace(/_+/g, ' ')
            .replace(/\s+/g, ' ')
            .split(' ')
            .filter(w => w.length > 0)
            .map(w => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ')
            .replace(/ And /g, ' & ')
            .trim();
          
          const mapping = enabledMappings.find(m => m.from === oldDimSlug);
          
          if (mapping) {
            const newDimSlug = mapping.to.toLowerCase().replace(/[^a-z0-9]/g, '_');
            const newQId = `q_${newDimSlug}_${qNum}`;
            newScores[newQId] = entry.scores[qId];
          }
          // If not enabled, skip this score (don't import)
        } else {
          // Keep as-is if can't parse
          newScores[qId] = entry.scores[qId];
        }
      });
      
      return { ...entry, scores: newScores };
    });
    
    applyImport({ ...data, history: remappedHistory });
  };

  const handleCSVImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csvText = event.target?.result;
        const lines = csvText.split('\n').filter(line => line.trim());
        
        if (lines.length < 2) {
          alert('CSV file is empty or has no data rows.');
          return;
        }
        
        // Parse header to find question and theme columns
        const headerLine = lines[0];
        const headers = parseCSVLine(headerLine);
        
        // Find column indices (case-insensitive, partial match)
        let questionCol = -1;
        let themeCol = -1;
        
        headers.forEach((header, i) => {
          const h = header.toLowerCase();
          if (h.includes('question') && questionCol === -1) questionCol = i;
          if ((h.includes('theme') || h.includes('dimension') || h.includes('category')) && themeCol === -1) themeCol = i;
        });
        
        if (questionCol === -1 || themeCol === -1) {
          alert(`Could not find required columns. Found headers: ${headers.join(', ')}`);
          return;
        }
        
        // Parse data rows
        const questionsByDimension = {};
        let successCount = 0;
        
        for (let i = 1; i < lines.length; i++) {
          const cells = parseCSVLine(lines[i]);
          if (cells.length <= Math.max(questionCol, themeCol)) continue;
          
          const questionText = cells[questionCol]?.trim();
          const themeFull = cells[themeCol]?.trim();
          
          if (!questionText || !themeFull) continue;
          
          // Extract dimension name (before parenthesis or full text)
          const dimMatch = themeFull.match(/^([^(]+)/);
          let rawDimension = dimMatch ? dimMatch[1].trim() : themeFull;
          
          // Create normalized key for deduplication (lowercase, no special chars, no spaces)
          const normalizedKey = rawDimension
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '')  // Remove ALL special chars and spaces
            .trim();
          
          // Find if this normalized key already exists under a different spelling
          let dimension = null;
          for (const existingDim of Object.keys(questionsByDimension)) {
            const existingKey = existingDim.toLowerCase().replace(/[^a-z0-9]/g, '');
            if (existingKey === normalizedKey) {
              dimension = existingDim;  // Reuse existing dimension name
              break;
            }
          }
          
          // If not found, create properly formatted dimension name
          if (!dimension) {
            dimension = rawDimension
              .toLowerCase()
              .replace(/&/g, ' and ')
              .replace(/[_\s]+/g, ' ')
              .replace(/[^a-z0-9 ]/g, '')
              .split(' ')
              .filter(w => w.length > 0)
              .map(w => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ')
              .replace(/ And /g, ' & ')
              .trim();
            questionsByDimension[dimension] = [];
          }
          
          questionsByDimension[dimension].push({
            id: `q_${dimension.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${questionsByDimension[dimension].length + 1}`,
            text: questionText,
            type: 'slider'
          });
          successCount++;
        }
        
        if (successCount === 0) {
          alert('No valid questions found in CSV.');
          return;
        }
        
        // Build custom DIMENSIONS structure
        const newDimensions = {};
        
        Object.keys(questionsByDimension).forEach((dim, index) => {
          const baseDim = DIMENSIONS[dim]; // Use original DIMENSIONS for window logic
          newDimensions[dim] = {
            color: COLOR_PALETTE[index % COLOR_PALETTE.length], // Rotate through palette
            questions: questionsByDimension[dim],
            windowLogic: baseDim ? baseDim.windowLogic : () => ({ 
              status: 'neutral', 
              label: 'Custom Phase', 
              insight: 'Custom questions - window awareness not yet configured for this dimension.' 
            })
          };
        });
        
        // Check if history exists - warn about potential data loss
        if (history.length > 0) {
          setDimensionChangeAction({ 
            type: 'csv', 
            data: { newDimensions, successCount } 
          });
          setShowDimensionChangeWarning(true);
        } else {
          setCustomQuestions(newDimensions);
          setScores({});
          alert(`✓ Imported ${successCount} questions across ${Object.keys(newDimensions).length} dimensions!`);
        }
        
      } catch (error) {
        console.error(error);
        alert('Error importing CSV: ' + error.message);
      }
    };
    reader.readAsText(file);
  };
  
  // Helper function to parse CSV line (handles quotes and commas)
  const parseCSVLine = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];
      
      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          current += '"';
          i++; // Skip next quote
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current);
    
    return result.map(cell => cell.trim());
  };

  // Prepare data for charts
  const radarData = Object.keys(activeDimensions).map(dim => ({
    dimension: dim,
    score: calculateDimensionScore(dim)
  }));

  const overallScore = calculateOverallScore();
  const overallStatus = getScoreStatus(overallScore);

  const tabs = ['overview', 'assessment', 'history', 'data'];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', color: 'white', marginBottom: '30px' }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5em', fontWeight: 'bold' }}>Wealth Scoreboard</h1>
        <p style={{ margin: '0', fontSize: '1.1em', opacity: 0.9 }}>Your life portfolio dashboard</p>
        <p style={{ margin: '5px 0 0', fontSize: '0.75em', opacity: 0.6 }}>
          Based on <a href="https://www.notion.so/Life-Compass-30164bc18fb28096adffcf13be8d552f?v=1c543062fc1a462f979a1dc2343994c2&source=copy_link" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'underline' }}>Life Compass</a> page on Notion
        </p>
      </div>

      {/* Tabs */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 30px', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '12px 30px',
              background: activeTab === tab ? 'white' : 'rgba(255,255,255,0.2)',
              color: activeTab === tab ? '#667eea' : 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: activeTab === tab ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Main Content */}
      {activeTab === 'overview' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* 2-Column Layout: Overall Score + Radar Chart */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', marginBottom: '30px' }}>
            {/* Overall Score - Left */}
            <div style={{ background: `linear-gradient(135deg, ${overallStatus.color} 0%, ${overallStatus.color}dd 100%)`, padding: '40px', borderRadius: '16px', color: 'white', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
              <h2 style={{ margin: '0 0 15px 0', fontSize: '1.3em', opacity: 0.95 }}>Overall Portfolio Health</h2>
              <div style={{ fontSize: '4em', fontWeight: 'bold', margin: '10px 0' }}>
                {overallScore.toFixed(1)}
                <span style={{ fontSize: '0.4em', opacity: 0.8 }}>/20</span>
              </div>
              <div style={{ fontSize: '1.5em', opacity: 0.95, marginBottom: '20px' }}>
                {overallStatus.label}
              </div>
              
              {/* Dimension Breakdown */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: '20px', marginTop: '10px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '0.85em' }}>
                  {Object.keys(activeDimensions).map(dim => {
                    const score = calculateDimensionScore(dim);
                    const status = getScoreStatus(score);
                    const isLow = score < 10;
                    
                    // Determine border color based on score
                    let borderColor;
                    if (score >= 15) {
                      borderColor = '#48bb78'; // Green - Thriving
                    } else if (score >= 13) {
                      borderColor = '#ed8936'; // Orange - Solid
                    } else {
                      borderColor = '#f56565'; // Red - Needs Attention
                    }
                    
                    return (
                      <div key={dim} style={{ 
                        textAlign: 'left', 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '8px 12px', 
                        background: 'rgba(255,255,255,0.95)',
                        borderRadius: '6px',
                        borderLeft: `6px solid ${borderColor}`,
                        boxShadow: `0 2px 8px ${borderColor}40`,
                        color: '#2d3748'
                      }}>
                        <span style={{ fontWeight: 600 }}>
                          {dim.split(' ')[0]}
                          {isLow && <span style={{ marginLeft: '6px' }}>⚠️</span>}
                        </span>
                        <span style={{ fontWeight: 700, fontSize: '1.1em' }}>{score.toFixed(1)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Radar Chart - Right */}
            <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '3px solid #e2e8f0', position: 'relative' }}>
              <ResponsiveContainer width="100%" height={380}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis 
                    dataKey="dimension"
                    tick={(props) => {
                      const { x, y, payload, index } = props;
                      const numDimensions = radarData.length;
                      const angle = (index * 360 / numDimensions) - 90; // Start from top
                      
                      // Calculate position offset to prevent overlap
                      const radius = 15;
                      let dx = 0, dy = 0;
                      
                      if (angle >= -90 && angle <= 90) {
                        // Right side
                        dx = radius;
                      } else {
                        // Left side
                        dx = -radius;
                      }
                      
                      // Vertical offset
                      if (angle > -45 && angle < 45) {
                        dy = -radius; // Top
                      } else if (angle > 135 || angle < -135) {
                        dy = radius; // Bottom
                      }
                      
                      return (
                        <text
                          x={x + dx}
                          y={y + dy}
                          textAnchor="middle"
                          fill="#4a5568"
                          fontSize="11"
                          fontWeight="500"
                        >
                          {payload.value}
                        </text>
                      );
                    }}
                  />
                  <PolarRadiusAxis domain={[0, 20]} angle={90} />
                  <Radar 
                    dataKey="score" 
                    stroke="#667eea" 
                    fill="#667eea" 
                    fillOpacity={0.6}
                    dot={(props) => {
                      const { cx, cy, index } = props;
                      const dimension = radarData[index].dimension;
                      const score = calculateDimensionScore(dimension);
                      let dotColor;
                      if (score >= 15) {
                        dotColor = '#48bb78'; // Green - Thriving
                      } else if (score >= 13) {
                        dotColor = '#ed8936'; // Orange - Solid
                      } else {
                        dotColor = '#f56565'; // Red - Needs Attention
                      }
                      return (
                        <circle 
                          cx={cx} 
                          cy={cy} 
                          r={4} 
                          fill={dotColor} 
                          stroke="white" 
                          strokeWidth={1.5}
                        />
                      );
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Window Awareness */}
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
              <h3 style={{ margin: 0, color: '#2d3748' }}>Window Awareness</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <label style={{ color: '#718096', fontSize: '0.9em' }}>Age:</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={(e) => setAge(Number(e.target.value))}
                  min="18"
                  max="100"
                  style={{ width: '70px', padding: '8px 12px', fontSize: '16px', border: '2px solid #e2e8f0', borderRadius: '8px', color: '#2d3748', backgroundColor: '#ffffff', fontWeight: '600', textAlign: 'center' }}
                />
              </div>
            </div>
            <p style={{ margin: '0 0 20px 0', fontSize: '0.85em', color: '#718096', fontStyle: 'italic' }}>
              Each dimension has its own optimal timing window. You may be in different phases for different wealth types.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
              {Object.keys(activeDimensions).map(dimension => {
                const window = activeDimensions[dimension].windowLogic(age);
                const borderColors = {
                  peak: '#48bb78',
                  building: '#ed8936',
                  constraint: '#f56565',
                  maintenance: '#718096'
                };
                return (
                  <div key={dimension} style={{ background: '#f7fafc', padding: '15px', borderRadius: '12px', border: `2px solid ${borderColors[window.status]}` }}>
                    <h4 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '0.95em' }}>{dimension}</h4>
                    <div style={{ fontSize: '0.85em', fontWeight: 600, color: borderColors[window.status], marginBottom: '10px' }}>
                      {window.label}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8em', color: '#4a5568', lineHeight: 1.4 }}>{window.insight}</p>
                  </div>
                );
              })}
            </div>

            {/* Life Curve Visualization */}
            <div style={{ marginTop: '30px', padding: '20px', background: '#f7fafc', borderRadius: '12px', border: '2px solid #e2e8f0' }}>
              <h4 style={{ margin: '0 0 20px 0', color: '#2d3748', textAlign: 'center', fontSize: '0.95em' }}>Your Position on the Life Arc</h4>
              <svg viewBox="0 0 800 200" style={{ width: '100%', height: 'auto' }}>
                {/* Background phases */}
                <rect x="0" y="140" width="200" height="40" fill="#e0f2fe" opacity="0.5" />
                <rect x="200" y="140" width="200" height="40" fill="#dcfce7" opacity="0.5" />
                <rect x="400" y="140" width="200" height="40" fill="#fee2e2" opacity="0.5" />
                <rect x="600" y="140" width="200" height="40" fill="#fef3c7" opacity="0.5" />
                
                {/* Phase labels */}
                <text x="100" y="165" fill="#0369a1" fontSize="11" textAnchor="middle" fontWeight="600">Building (18-35)</text>
                <text x="300" y="165" fill="#16a34a" fontSize="11" textAnchor="middle" fontWeight="600">Peak Leverage (35-60)</text>
                <text x="500" y="165" fill="#dc2626" fontSize="11" textAnchor="middle" fontWeight="600">Time Famine (40-55)</text>
                <text x="700" y="165" fill="#ca8a04" fontSize="11" textAnchor="middle" fontWeight="600">Transition (60+)</text>
                
                {/* The curve - representing combined wealth utility */}
                <path
                  d="M 50 120 Q 150 50, 250 40 Q 350 35, 450 50 Q 550 70, 650 100 Q 700 120, 750 135"
                  fill="none"
                  stroke="#667eea"
                  strokeWidth="3"
                  opacity="0.6"
                />
                
                {/* Shaded area under curve */}
                <path
                  d="M 50 120 Q 150 50, 250 40 Q 350 35, 450 50 Q 550 70, 650 100 Q 700 120, 750 135 L 750 140 L 50 140 Z"
                  fill="#667eea"
                  opacity="0.1"
                />
                
                {/* Age markers on x-axis */}
                {[20, 30, 40, 50, 60, 70, 80].map(markerAge => {
                  const x = 50 + ((markerAge - 18) / (82 - 18)) * 700;
                  return (
                    <g key={markerAge}>
                      <line x1={x} y1="135" x2={x} y2="145" stroke="#cbd5e0" strokeWidth="1" />
                      <text x={x} y="195" fill="#718096" fontSize="10" textAnchor="middle">{markerAge}</text>
                    </g>
                  );
                })}
                
                {/* Current position indicator */}
                {(() => {
                  const clampedAge = Math.max(18, Math.min(82, age));
                  const x = 50 + ((clampedAge - 18) / (82 - 18)) * 700;
                  // Calculate y position on curve
                  let y;
                  if (clampedAge < 35) {
                    const t = (clampedAge - 18) / (35 - 18);
                    y = 120 - t * 70; // descending to peak
                  } else if (clampedAge <= 60) {
                    const t = (clampedAge - 35) / (60 - 35);
                    y = 40 + t * 10; // slight rise at peak
                  } else {
                    const t = (clampedAge - 60) / (82 - 60);
                    y = 100 + t * 35; // ascending decline
                  }
                  
                  return (
                    <g>
                      {/* Vertical line from curve to axis */}
                      <line x1={x} y1={y} x2={x} y2="140" stroke="#667eea" strokeWidth="2" strokeDasharray="4,4" />
                      {/* Current position marker */}
                      <circle cx={x} cy={y} r="8" fill="#667eea" stroke="white" strokeWidth="3" />
                      <text x={x} y={y - 15} fill="#2d3748" fontSize="13" fontWeight="700" textAnchor="middle">You are here</text>
                    </g>
                  );
                })()}
                
                {/* Y-axis label */}
                <text x="20" y="30" fill="#718096" fontSize="11" textAnchor="middle" transform="rotate(-90, 20, 80)">Life Utility →</text>
                <text x="400" y="15" fill="#2d3748" fontSize="12" textAnchor="middle" fontWeight="600">Combined Wealth Utility Across Life</text>
              </svg>
              <p style={{ margin: '15px 0 0 0', fontSize: '0.8em', color: '#718096', textAlign: 'center', lineHeight: 1.5 }}>
                <strong style={{ color: '#2d3748' }}>Note:</strong> This curve shows your <strong>overall position in life</strong>, not individual wealth dimensions. 
                Each dimension above has its own timeline—you can be in "Peak Leverage" overall while experiencing "Time Famine" in Career Development.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Assessment Tab */}
      {activeTab === 'assessment' && (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '30px', color: 'white', textAlign: 'center', fontSize: '2em', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Period Assessment</h2>

          {Object.keys(activeDimensions).map(dimension => {
            const dimData = activeDimensions[dimension];
            const currentScore = calculateDimensionScore(dimension);
            const scoreStatus = getScoreStatus(currentScore);
            return (
              <div key={dimension} style={{ background: 'white', padding: '30px', borderRadius: '12px', marginBottom: '25px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: `4px solid ${dimData.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: `3px solid ${dimData.color}`, paddingBottom: '15px', gap: '20px', flexWrap: 'wrap' }}>
                  {/* Left: Title */}
                  <div>
                    <h3 style={{ margin: 0, color: dimData.color, fontSize: '1.4em', fontWeight: 700 }}>
                      {dimension}
                    </h3>
                  </div>
                  
                  {/* Right: Compact Progress Bar with Status */}
                  <div style={{ flex: '0 0 auto', minWidth: '300px', maxWidth: '400px' }}>
                    <div style={{ position: 'relative', height: '32px', background: 'linear-gradient(to right, #f56565 0%, #ed8936 50%, #48bb78 100%)', borderRadius: '16px', overflow: 'visible' }}>
                      {/* Score markers */}
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 8px' }}>
                        <span style={{ fontSize: '0.65em', color: 'white', fontWeight: 600, opacity: 0.7 }}>0</span>
                        <span style={{ fontSize: '0.65em', color: 'white', fontWeight: 600, opacity: 0.7 }}>10</span>
                        <span style={{ fontSize: '0.65em', color: 'white', fontWeight: 600, opacity: 0.7 }}>15</span>
                        <span style={{ fontSize: '0.65em', color: 'white', fontWeight: 600, opacity: 0.7 }}>20</span>
                      </div>
                      
                      {/* Current position marker */}
                      <div style={{ 
                        position: 'absolute', 
                        left: `${Math.min((currentScore / 20) * 100, 100)}%`, 
                        top: '50%', 
                        transform: 'translate(-50%, -50%)',
                        width: '42px',
                        height: '42px',
                        background: 'white',
                        borderRadius: '50%',
                        border: '3px solid #2d3748',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                        zIndex: 10
                      }}>
                        <div style={{ fontSize: '0.95em', fontWeight: 'bold', color: '#2d3748' }}>
                          {currentScore.toFixed(1)}
                        </div>
                      </div>
                    </div>
                    {/* Status label under the bar */}
                    <div style={{ marginTop: '8px', textAlign: 'center', fontSize: '0.85em', color: scoreStatus.color, fontWeight: 600 }}>
                      {scoreStatus.label}
                    </div>
                  </div>
                </div>
                
                {dimData.questions.map(question => (
                  <div key={question.id} style={{ marginBottom: '25px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#2d3748', fontWeight: 600 }}>
                      {question.text}
                    </label>
                    {question.subtext && (
                      <div style={{ fontSize: '0.85em', color: '#718096', marginBottom: '10px' }}>
                        {question.subtext}
                      </div>
                    )}
                    
                    {question.type === 'slider' && (
                      <div>
                        <input 
                          type="range"
                          min="0"
                          max="20"
                          step="1"
                          value={scores[question.id] || 10}
                          onChange={(e) => setScores(prev => ({ ...prev, [question.id]: Number(e.target.value) }))}
                          style={{ width: '100%', margin: '10px 0' }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9em', color: '#718096' }}>
                          <span>0 (Poor)</span>
                          <span style={{ fontWeight: 600, fontSize: '1.2em', color: dimData.color }}>
                            {scores[question.id] || 10}
                          </span>
                          <span>20 (Excellent)</span>
                        </div>
                      </div>
                    )}
                    
                    {question.type === 'metric' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input 
                          type="number"
                          min="0"
                          max={question.max}
                          value={scores[question.id] || 0}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setScores(prev => ({ ...prev, [question.id]: Math.min(val, question.max || 100) }));
                          }}
                          style={{ 
                            width: '100px', 
                            padding: '10px', 
                            fontSize: '16px', 
                            border: '2px solid #e2e8f0', 
                            borderRadius: '8px',
                            color: '#000000',
                            backgroundColor: '#ffffff',
                            fontWeight: '600'
                          }}
                        />
                        <span style={{ color: '#718096' }}>{question.unit}</span>
                        <span style={{ marginLeft: 'auto', color: '#718096', fontSize: '0.85em' }}>
                          (Max: {question.max} {question.unit})
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );
          })}

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            {showSaveSuccess && (
              <div style={{ background: '#48bb78', color: 'white', padding: '15px', borderRadius: '8px', marginBottom: '20px', textAlign: 'center', fontWeight: 600, maxWidth: '400px', margin: '0 auto 20px' }}>
                Assessment saved successfully!
              </div>
            )}
            
            <button 
              onClick={saveAssessment}
              style={{
                padding: '15px 50px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(102,126,234,0.4)',
                transition: 'transform 0.2s'
              }}
            >
              Save Assessment
            </button>
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '25px', color: 'white', textAlign: 'center', fontSize: '2em', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Assessment History</h2>
          
          {history.length === 0 ? (
            <div style={{ background: 'white', padding: '60px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
              <p style={{ color: '#718096', fontSize: '1.2em' }}>No assessments saved yet.</p>
              <p style={{ color: '#718096' }}>Complete an assessment to start tracking your progress over time.</p>
            </div>
          ) : (
            <>
              {/* Line Chart */}
              <div style={{ background: 'white', padding: '32px', borderRadius: '16px', marginBottom: '30px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <h3 style={{ margin: '0', color: '#1a202c', fontSize: '1.5em', fontWeight: 600 }}>
                    Score Trends (Last 10 Assessments)
                  </h3>
                </div>
                <svg viewBox="0 0 800 400" style={{ width: '100%', height: 'auto' }}>
                  <defs>
                    {Object.keys(activeDimensions).map((dim, i) => (
                      <linearGradient key={dim} id={`gradient-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: activeDimensions[dim].color, stopOpacity: 0.3 }} />
                        <stop offset="100%" style={{ stopColor: activeDimensions[dim].color, stopOpacity: 0.05 }} />
                      </linearGradient>
                    ))}
                  </defs>
                  
                  {/* Grid lines */}
                  {[0, 5, 10, 15, 20].map(val => (
                    <g key={val}>
                      <line x1="60" y1={350 - val * 15} x2="760" y2={350 - val * 15} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="45" y={355 - val * 15} fill="#718096" fontSize="12" textAnchor="end">{val}</text>
                    </g>
                  ))}
                  
                  {/* X-axis labels */}
                  {history.slice(-10).map((entry, i) => {
                    const displayHistory = history.slice(-10);
                    const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
                    const date = new Date(entry.date);
                    return (
                      <text key={i} x={x} y="380" fill="#718096" fontSize="11" textAnchor="middle">
                        {date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </text>
                    );
                  })}
                  
                  {/* Lines for each dimension */}
                  {Object.keys(activeDimensions).filter(dim => visibleDimensions[dim]).map((dim, dimIndex) => {
                    const displayHistory = history.slice(-10);
                    const allPoints = displayHistory.map((entry, i) => {
                      const score = calculateHistoryDimensionScore(entry, dim);
                      const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
                      const y = score !== null ? 350 - score * 15 : null;
                      const date = new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      return { x, y, score, date, entryIndex: i, dimIndex, hasData: score !== null };
                    });
                    
                    const points = allPoints.filter(p => p.hasData);
                    
                    if (points.length === 0) return null;
                    
                    const pathData = points.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
                    ).join(' ');
                    
                    return (
                      <g key={dim}>
                        <path d={pathData} fill="none" stroke={activeDimensions[dim].color} strokeWidth="2.5" strokeLinecap="round" />
                        {points.map((p, i) => (
                          <circle 
                            key={i}
                            cx={p.x} 
                            cy={p.y} 
                            r="5" 
                            fill={activeDimensions[dim].color}
                            stroke="white"
                            strokeWidth="2"
                          />
                        ))}
                      </g>
                    );
                  })}
                  
                  {/* Overall Portfolio Score Line */}
                  {visibleDimensions['Overall Portfolio'] && (() => {
                    const displayHistory = history.slice(-10);
                    const overallPoints = displayHistory.map((entry, i) => {
                      const score = calculateHistoryOverallScore(entry);
                      const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
                      const y = 350 - score * 15;
                      return { x, y, score };
                    });
                    
                    const pathData = overallPoints.map((p, i) => 
                      `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
                    ).join(' ');
                    
                    return (
                      <g>
                        <path d={pathData} fill="none" stroke="#2d3748" strokeWidth="3.5" strokeDasharray="5,5" opacity="0.7" />
                      </g>
                    );
                  })()}
                  
                  {/* Render all points with overlap detection */}
                  {(() => {
                    // Collect all points from all dimensions (only visible ones)
                    const allPoints = [];
                    const displayHistory = history.slice(-10);
                    Object.keys(activeDimensions).filter(dim => visibleDimensions[dim]).forEach((dim, dimIndex) => {
                      displayHistory.forEach((entry, i) => {
                        const score = calculateHistoryDimensionScore(entry, dim);
                        if (score === null) return;
                        
                        const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
                        const y = 350 - score * 15;
                        const date = new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        allPoints.push({ x, y, score, date, dim, dimIndex, entryIndex: i, baseX: x, baseY: y });
                      });
                    });
                    
                    // Add Overall Portfolio points if visible
                    if (visibleDimensions['Overall Portfolio']) {
                      displayHistory.forEach((entry, i) => {
                        const score = calculateHistoryOverallScore(entry);
                        const x = 60 + (i * (700 / Math.max(displayHistory.length - 1, 1)));
                        const y = 350 - score * 15;
                        const date = new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                        allPoints.push({ x, y, score, date, dim: 'Overall Portfolio', dimIndex: 99, entryIndex: i, baseX: x, baseY: y });
                      });
                    }
                    
                    // Group points by entry index
                    const pointsByEntry = {};
                    allPoints.forEach(point => {
                      if (!pointsByEntry[point.entryIndex]) {
                        pointsByEntry[point.entryIndex] = [];
                      }
                      pointsByEntry[point.entryIndex].push(point);
                    });
                    
                    // Apply offsets within each entry group
                    const processedPoints = [];
                    Object.values(pointsByEntry).forEach(entryPoints => {
                      // Sort by score to group similar scores
                      entryPoints.sort((a, b) => a.score - b.score);
                      
                      // Find clusters of overlapping scores (within 1.0 points)
                      const clusters = [];
                      let currentCluster = [entryPoints[0]];
                      
                      for (let i = 1; i < entryPoints.length; i++) {
                        if (Math.abs(entryPoints[i].score - currentCluster[currentCluster.length - 1].score) < 1.0) {
                          currentCluster.push(entryPoints[i]);
                        } else {
                          clusters.push(currentCluster);
                          currentCluster = [entryPoints[i]];
                        }
                      }
                      clusters.push(currentCluster);
                      
                      // Apply circular offset within each cluster
                      clusters.forEach(cluster => {
                        if (cluster.length === 1) {
                          processedPoints.push(cluster[0]);
                        } else {
                          cluster.forEach((point, idx) => {
                            const angle = (idx * 2 * Math.PI) / cluster.length;
                            const offsetDistance = 10;
                            processedPoints.push({
                              ...point,
                              x: point.baseX + Math.cos(angle) * offsetDistance,
                              y: point.baseY + Math.sin(angle) * offsetDistance
                            });
                          });
                        }
                      });
                    });
                    
                    return processedPoints.map((p) => {
                      // Get color for this dimension (handle Overall Portfolio specially)
                      const pointColor = p.dim === 'Overall Portfolio' ? '#2d3748' : activeDimensions[p.dim].color;
                      
                      return (
                      <g key={`point-${p.dimIndex}-${p.entryIndex}`}>
                        {/* Connector line from base position to offset position (for offset dots only) */}
                        {(p.x !== p.baseX || p.y !== p.baseY) && (
                          <line
                            x1={p.baseX}
                            y1={p.baseY}
                            x2={p.x}
                            y2={p.y}
                            stroke={pointColor}
                            strokeWidth="1.5"
                            opacity="0.5"
                          />
                        )}
                        {/* Larger invisible circle for easier hovering */}
                        <circle 
                          cx={p.x} 
                          cy={p.y} 
                          r="12" 
                          fill="transparent"
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={(e) => {
                            const tooltip = document.getElementById(`tooltip-${p.dimIndex}-${p.entryIndex}`);
                            if (tooltip) tooltip.style.display = 'block';
                            const circle = document.getElementById(`circle-${p.dimIndex}-${p.entryIndex}`);
                            if (circle) circle.setAttribute('r', '6');
                          }}
                          onMouseLeave={(e) => {
                            const tooltip = document.getElementById(`tooltip-${p.dimIndex}-${p.entryIndex}`);
                            if (tooltip) tooltip.style.display = 'none';
                            const circle = document.getElementById(`circle-${p.dimIndex}-${p.entryIndex}`);
                            if (circle) circle.setAttribute('r', '4');
                          }}
                        />
                        {/* Visible circle */}
                        <circle 
                          id={`circle-${p.dimIndex}-${p.entryIndex}`}
                          cx={p.x} 
                          cy={p.y} 
                          r="4" 
                          fill={pointColor}
                          style={{ transition: 'r 0.2s', pointerEvents: 'none' }}
                        />
                        {/* Tooltip */}
                        <g id={`tooltip-${p.dimIndex}-${p.entryIndex}`} style={{ display: 'none', pointerEvents: 'none' }}>
                          {(() => {
                            // Adjust tooltip position to stay within bounds
                            let tooltipX = p.x - 60;
                            let tooltipY = p.y - 55;
                            
                            // If too close to left edge
                            if (tooltipX < 10) tooltipX = 10;
                            // If too close to right edge
                            if (tooltipX + 120 > 790) tooltipX = 670;
                            // If too close to top edge
                            if (tooltipY < 5) tooltipY = p.y + 10;
                            
                            return (
                              <>
                                <rect 
                                  x={tooltipX} 
                                  y={tooltipY} 
                                  width="120" 
                                  height="45" 
                                  fill="white" 
                                  stroke={pointColor}
                                  strokeWidth="2"
                                  rx="6"
                                  filter="drop-shadow(0 2px 8px rgba(0,0,0,0.15))"
                                />
                                <text x={tooltipX + 60} y={tooltipY + 15} fill="#2d3748" fontSize="11" fontWeight="600" textAnchor="middle">
                                  {p.dim}
                                </text>
                                <text x={tooltipX + 60} y={tooltipY + 28} fill="#718096" fontSize="10" textAnchor="middle">
                                  {p.date}
                                </text>
                                <text x={tooltipX + 60} y={tooltipY + 41} fill={pointColor} fontSize="13" fontWeight="700" textAnchor="middle">
                                  Score: {p.score.toFixed(1)}
                                </text>
                              </>
                            );
                          })()}
                        </g>
                      </g>
                    );
                    });
                  })()}
                </svg>
                
                {/* Legend - Clickable toggles */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
                  {Object.keys(activeDimensions).map(dim => {
                    const isVisible = visibleDimensions[dim];
                    return (
                      <div 
                        key={dim} 
                        onClick={() => setVisibleDimensions(prev => ({ ...prev, [dim]: !prev[dim] }))}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px',
                          cursor: 'pointer',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          background: isVisible ? 'transparent' : '#f7fafc',
                          opacity: isVisible ? 1 : 0.4,
                          transition: 'all 0.2s',
                          border: `2px solid ${isVisible ? activeDimensions[dim].color : '#e2e8f0'}`
                        }}
                      >
                        <div style={{ 
                          width: '20px', 
                          height: '3px', 
                          background: activeDimensions[dim].color, 
                          borderRadius: '2px' 
                        }}></div>
                        <span style={{ fontSize: '0.9em', color: '#4a5568', fontWeight: isVisible ? 600 : 400 }}>
                          {dim}
                        </span>
                      </div>
                    );
                  })}
                  
                  {/* Overall Portfolio - Toggleable */}
                  <div 
                    onClick={() => setVisibleDimensions(prev => ({ ...prev, 'Overall Portfolio': !prev['Overall Portfolio'] }))}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '8px',
                      cursor: 'pointer',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      background: visibleDimensions['Overall Portfolio'] ? 'transparent' : '#f7fafc',
                      opacity: visibleDimensions['Overall Portfolio'] ? 1 : 0.4,
                      transition: 'all 0.2s',
                      border: `2px solid ${visibleDimensions['Overall Portfolio'] ? '#2d3748' : '#e2e8f0'}`
                    }}
                  >
                    <div style={{ 
                      width: '20px', 
                      height: '3px', 
                      background: '#2d3748', 
                      borderRadius: '2px'
                    }}></div>
                    <span style={{ fontSize: '0.9em', color: '#2d3748', fontWeight: visibleDimensions['Overall Portfolio'] ? 600 : 400 }}>
                      Overall Portfolio
                    </span>
                  </div>
                </div>
                <p style={{ textAlign: 'left', color: '#718096', fontSize: '0.85em', marginTop: '16px', marginBottom: 0, fontStyle: 'italic' }}>
                  Where data points are missing, it's because dimension structures changed and historical data wasn't carried forward.
                </p>
              </div>

              {/* History entries */}
              <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ margin: 0, color: '#2d3748' }}>All Assessments ({history.length})</h3>
                  <button 
                    onClick={() => setShowHistoryList(!showHistoryList)}
                    style={{ 
                      padding: '8px 16px', 
                      background: '#667eea', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '14px'
                    }}
                  >
                    {showHistoryList ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showHistoryList && (
                <div style={{ display: 'grid', gap: '15px' }}>
                  {[...history].reverse().map((entry, idx) => {
                    const entryDate = new Date(entry.date);
                    const actualIndex = history.length - 1 - idx;
                    const dimensionScores = Object.keys(activeDimensions).map(dim => ({
                      name: dim,
                      score: calculateHistoryDimensionScore(entry, dim)
                    }));
                    // Calculate average excluding null values
                    const validScores = dimensionScores.filter(ds => ds.score !== null);
                    const avgScore = validScores.length > 0
                      ? validScores.reduce((a, b) => a + b.score, 0) / validScores.length
                      : 10;
                    
                    return (
                      <div key={idx} style={{ padding: '20px', background: '#f7fafc', borderRadius: '12px', borderLeft: '4px solid #667eea' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                          <div>
                            <div style={{ fontWeight: 600, color: '#2d3748', fontSize: '1.1em', marginBottom: '5px' }}>
                              {entryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                            <div style={{ color: '#718096', fontSize: '0.9em' }}>
                              Age: {entry.age} • Overall: {avgScore.toFixed(1)}/20
                            </div>
                          </div>
                          <button
                            onClick={() => setDeleteIndex(actualIndex)}
                            onMouseOver={(e) => e.currentTarget.style.background = '#e53e3e'}
                            onMouseOut={(e) => e.currentTarget.style.background = '#f56565'}
                            style={{
                              padding: '6px 12px',
                              background: '#f56565',
                              color: 'white',
                              border: 'none',
                              borderRadius: '6px',
                              fontSize: '13px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              flexShrink: 0
                            }}
                          >
                            Delete
                          </button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px', fontSize: '0.85em', color: '#4a5568' }}>
                          {dimensionScores.map(ds => (
                            <div key={ds.name}>
                              {ds.name.split(' ')[0]}: <span style={{ fontWeight: 600, color: '#667eea' }}>
                                {ds.score !== null ? ds.score.toFixed(1) : 'N/A'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Data Tab */}
      {activeTab === 'data' && (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ marginBottom: '25px', color: 'white', textAlign: 'center', fontSize: '2em', fontWeight: 'bold', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Data Management</h2>
          
          {/* Import Instructions */}
          <div style={{ background: '#fff3cd', padding: '20px', borderRadius: '12px', marginBottom: '20px', borderLeft: '4px solid #ffc107' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#856404', fontSize: '1.1em' }}>📋 Import Order Matters</h3>
            <p style={{ color: '#856404', margin: 0, fontSize: '0.95em', lineHeight: 1.6 }}>
              <strong>1. Import Data (JSON) first</strong> - to load your historical assessments<br/>
              <strong>2. Import Dimensions & Questions (CSV) second</strong> - if you want to change the existing wealth dimensions and questions<br/>
              <span style={{ fontSize: '0.9em', fontStyle: 'italic' }}>Note: CSV import will overwrite existing dimensions and questions.</span>
            </p>
          </div>
          
          {/* Import Data (JSON) - First */}
          <div style={{ background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginBottom: '15px' }}>Import Data</h3>
            <p style={{ color: '#718096', marginBottom: '15px' }}>Restore from exported file.</p>
            {showImportSuccess && (
              <p style={{ color: '#48bb78', marginBottom: '15px', fontWeight: 600, fontSize: '0.9em' }}>
                ✓ Data imported successfully! ({history.length} assessment{history.length !== 1 ? 's' : ''} loaded)
              </p>
            )}
            <input 
              ref={fileInputRef} 
              type="file" 
              accept=".json" 
              onChange={handleImport} 
              style={{ 
                padding: '10px', 
                border: '2px solid #2d3748', 
                borderRadius: '8px', 
                width: '100%',
                color: '#000000',
                backgroundColor: '#ffffff',
                fontWeight: '600'
              }} 
            />
          </div>

          {/* Import Dimensions & Questions (CSV) - Second */}
          <div style={{ background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginBottom: '15px' }}>Import Dimensions & Questions (CSV)</h3>
            <p style={{ color: '#718096', marginBottom: '15px' }}>Replace current wealth dimensions and questions with custom ones from CSV. Historical scores are preserved.</p>
            {customQuestions && (
              <p style={{ color: '#48bb78', marginBottom: '15px', fontWeight: 600, fontSize: '0.9em' }}>
                ✓ Using custom questions ({Object.values(customQuestions).reduce((sum, dim) => sum + dim.questions.length, 0)} total)
              </p>
            )}
            <input 
              ref={csvInputRef} 
              type="file" 
              accept=".csv" 
              onChange={handleCSVImport} 
              style={{ 
                padding: '10px', 
                border: '2px solid #ed8936', 
                borderRadius: '8px', 
                width: '100%',
                color: '#000000',
                backgroundColor: '#ffffff',
                fontWeight: '600',
                marginBottom: '15px'
              }} 
            />
            {customQuestions && (
              <button 
                onClick={() => {
                  if (history.length > 0) {
                    setDimensionChangeAction({ type: 'reset' });
                    setShowDimensionChangeWarning(true);
                  } else {
                    setShowResetConfirm(true);
                  }
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#e53e3e'}
                onMouseOut={(e) => e.currentTarget.style.background = '#f56565'}
                style={{ 
                  padding: '10px 20px', 
                  background: '#f56565', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  cursor: 'pointer' 
                }}
              >
                Reset to Default Questions
              </button>
            )}
          </div>
          
          {/* Export Data (JSON) - Third */}
          <div style={{ background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginBottom: '15px' }}>Export Data (JSON)</h3>
            <p style={{ color: '#718096', marginBottom: '15px' }}>Download your compass data as JSON for backup and import.</p>
            <button onClick={exportData} style={{ padding: '12px 30px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(102,126,234,0.3)' }}>
              Download JSON
            </button>
          </div>

          {/* Export Full Report (HTML) - Fourth */}
          <div style={{ background: 'white', padding: '25px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginBottom: '15px' }}>Export Full Report (HTML)</h3>
            <p style={{ color: '#718096', marginBottom: '15px' }}>Download a comprehensive report with all answers, scores, and trends (printable).</p>
            <button onClick={exportHTML} style={{ padding: '12px 30px', background: '#48bb78', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(72,187,120,0.3)' }}>
              Download HTML
            </button>
          </div>

          {/* Assessment History */}
          <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, color: '#2d3748' }}>Assessment History ({history.length})</h3>
              {history.length > 0 && (
                <button 
                  onClick={() => setShowDataHistory(!showDataHistory)}
                  style={{ 
                    padding: '8px 16px', 
                    background: '#667eea', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: '14px'
                  }}
                >
                  {showDataHistory ? 'Hide' : 'Show'}
                </button>
              )}
            </div>
            <p style={{ color: '#718096', marginBottom: '20px' }}>
              {history.length === 0 ? 'No assessments saved yet. Complete an assessment to start tracking.' : `You have ${history.length} saved assessment${history.length !== 1 ? 's' : ''}.`}
            </p>
            
            {showDataHistory && (
              <div style={{ display: 'grid', gap: '15px' }}>
                {[...history].reverse().map((entry, idx) => {
                  const actualIndex = history.length - 1 - idx;
                  const entryDate = new Date(entry.date);
                  
                  const dimensionScores = Object.keys(activeDimensions).map(dim => ({
                    name: dim,
                    score: calculateHistoryDimensionScore(entry, dim)
                  }));
                  const validScores = dimensionScores.filter(ds => ds.score !== null);
                  const avgScore = validScores.length > 0 
                    ? validScores.reduce((a, b) => a + b.score, 0) / validScores.length 
                    : 10;
                  
                  return (
                    <div key={actualIndex} style={{ padding: '20px', background: '#f7fafc', borderRadius: '12px', borderLeft: '4px solid #667eea' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                        <div>
                          <div style={{ fontWeight: 600, color: '#2d3748', fontSize: '1.1em', marginBottom: '5px' }}>
                            {entryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </div>
                          <div style={{ color: '#718096', fontSize: '0.9em' }}>
                            Age: {entry.age} • Overall: {avgScore.toFixed(1)}/20
                          </div>
                        </div>
                        <button
                          onClick={() => setDeleteIndex(actualIndex)}
                          onMouseOver={(e) => e.currentTarget.style.background = '#e53e3e'}
                          onMouseOut={(e) => e.currentTarget.style.background = '#f56565'}
                          style={{
                            padding: '6px 12px',
                            background: '#f56565',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '13px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            flexShrink: 0
                          }}
                        >
                          Delete
                        </button>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px', fontSize: '0.85em', color: '#4a5568' }}>
                        {dimensionScores.map(ds => (
                          <div key={ds.name}>
                            {ds.name.split(' ')[0]}: <span style={{ fontWeight: 600, color: '#667eea' }}>
                              {ds.score !== null ? ds.score.toFixed(1) : 'N/A'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteIndex !== null && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '400px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginTop: 0, color: '#2d3748' }}>Delete Assessment?</h3>
            <p style={{ color: '#718096' }}>This cannot be undone.</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => {
                  setHistory(prev => prev.filter((_, i) => i !== deleteIndex));
                  setDeleteIndex(null);
                }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#f56565',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteIndex(null)}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#e2e8f0',
                  color: '#2d3748',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '400px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ marginTop: 0, color: '#2d3748' }}>Reset to Default Questions?</h3>
            <p style={{ color: '#718096' }}>Your history will be preserved but current assessment will be cleared.</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => {
                  setCustomQuestions(null);
                  setScores({});
                  setShowResetConfirm(false);
                }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#f56565',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Reset
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: '#e2e8f0',
                  color: '#2d3748',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dimension Mapping Dialog */}
      {showMappingDialog && proposedMappings && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h3 style={{ marginTop: 0, color: '#2d3748' }}>Import History - Dimension Mapping</h3>
            
            {proposedMappings.filter(m => m.to !== null).length > 0 ? (
              <p style={{ color: '#718096', marginBottom: '20px' }}>
                Found {proposedMappings.filter(m => m.to !== null).length} potential {proposedMappings.filter(m => m.to !== null).length === 1 ? 'match' : 'matches'}. 
                Select which dimensions to import:
              </p>
            ) : (
              <p style={{ color: '#718096', marginBottom: '20px' }}>
                No matching dimensions found. Your history uses dimensions that don't exist in your current structure.
              </p>
            )}
            
            <div style={{ marginBottom: '20px' }}>
              {proposedMappings.map((m, i) => (
                <div key={i} style={{
                  padding: '12px',
                  background: m.to ? '#f7fafc' : '#fef5e7',
                  borderRadius: '8px',
                  marginBottom: '10px',
                  borderLeft: m.to ? '3px solid #48bb78' : '3px solid #f6ad55',
                  opacity: m.to && !m.enabled ? 0.6 : 1
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {m.to && (
                      <input 
                        type="checkbox" 
                        checked={m.enabled}
                        onChange={(e) => {
                          const updated = [...proposedMappings];
                          updated[i].enabled = e.target.checked;
                          setProposedMappings(updated);
                        }}
                        style={{ 
                          width: '18px', 
                          height: '18px', 
                          cursor: 'pointer',
                          flexShrink: 0
                        }}
                      />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <div>
                          <strong style={{ color: '#2d3748' }}>{m.from}</strong>
                          {m.to ? (
                            <>
                              <span style={{ margin: '0 8px', color: '#718096' }}>→</span>
                              <strong style={{ color: '#667eea' }}>{m.to}</strong>
                            </>
                          ) : (
                            <span style={{ marginLeft: '8px', color: '#d97706', fontSize: '0.9em' }}>
                              (no match found)
                            </span>
                          )}
                        </div>
                        {m.to && (
                          <span style={{ 
                            padding: '2px 8px',
                            background: m.score >= 0.8 ? '#c6f6d5' : m.score >= 0.6 ? '#fef3c7' : '#fed7d7',
                            color: m.score >= 0.8 ? '#22543d' : m.score >= 0.6 ? '#92400e' : '#742a2a',
                            borderRadius: '12px',
                            fontSize: '0.85em',
                            fontWeight: 600
                          }}>
                            {(m.score * 100).toFixed(0)}% match
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.85em', color: '#718096' }}>
                        {m.to ? 
                          `Similarity score: ${(m.score * 100).toFixed(0)}% of dimension keywords match` :
                          'This dimension will be discarded'
                        }
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => {
                  applyImportWithMapping(pendingImport, proposedMappings);
                  setShowMappingDialog(false);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                Import Selected ({proposedMappings.filter(m => m.enabled).length})
              </button>
              <button
                onClick={() => {
                  // Discard all history, keep current dimensions
                  if (pendingImport.age !== undefined) setAge(Number(pendingImport.age));
                  setScores({});
                  setShowImportSuccess(true);
                  setShowMappingDialog(false);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#e2e8f0',
                  color: '#2d3748',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '15px'
                }}
              >
                Discard All History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dimension Change Warning Dialog */}
      {showDimensionChangeWarning && dimensionChangeAction && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1001
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '12px',
            maxWidth: '500px'
          }}>
            <h3 style={{ marginTop: 0, color: '#d97706' }}>⚠️ Historical Data Warning</h3>
            <p style={{ color: '#2d3748', lineHeight: 1.6 }}>
              {dimensionChangeAction.type === 'reset' 
                ? 'Resetting to default questions will change your dimension structure.'
                : 'Importing new questions will change your dimension structure.'
              }
            </p>
            <p style={{ color: '#2d3748', lineHeight: 1.6 }}>
              <strong>Your history ({history.length} assessment{history.length !== 1 ? 's' : ''}) may lose data</strong> for dimensions that no longer match the new structure.
            </p>
            <p style={{ color: '#718096', fontSize: '0.9em', lineHeight: 1.6 }}>
              Scores from old dimensions that don't align with your new dimensions will be discarded from history charts and reports.
            </p>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => {
                  if (dimensionChangeAction.type === 'reset') {
                    setShowResetConfirm(true);
                  } else if (dimensionChangeAction.type === 'csv') {
                    const { newDimensions, successCount } = dimensionChangeAction.data;
                    setCustomQuestions(newDimensions);
                    setScores({});
                    alert(`✓ Imported ${successCount} questions across ${Object.keys(newDimensions).length} dimensions!`);
                  }
                  setShowDimensionChangeWarning(false);
                  setDimensionChangeAction(null);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#f59e0b',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Proceed Anyway
              </button>
              <button
                onClick={() => {
                  setShowDimensionChangeWarning(false);
                  setDimensionChangeAction(null);
                }}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#e2e8f0',
                  color: '#2d3748',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WealthScoreboard;
