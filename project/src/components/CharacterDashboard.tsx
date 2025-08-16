import React, { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  DollarSign, 
  Heart, 
  Home,
  Clock,
  TrendingUp,
  Calendar,
  Award,
  AlertCircle,
  CheckCircle,
  Star,
  Activity,
  Target,
  Trophy,
  ActivitySquare
} from 'lucide-react';
import { Character } from '../types/Character';
import SportsManagerGame from '../careers/SportsManagerGame/app/page';

interface CharacterDashboardProps {
  character: Character;
}

export const CharacterDashboard: React.FC<CharacterDashboardProps> = ({ character }) => {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'events' | 'stats' | 'details'>('overview');
  const [localCharacter, setLocalCharacter] = useState(character);

  const getLifeStageColor = (stage: string) => {
    const colors = {
      Baby: 'bg-pink-100 text-pink-800',
      Toddler: 'bg-purple-100 text-purple-800',
      Child: 'bg-blue-100 text-blue-800',
      Teen: 'bg-green-100 text-green-800',
      Adult: 'bg-orange-100 text-orange-800',
      Elder: 'bg-gray-100 text-gray-800'
    };
    return colors[stage as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(amount);
  };

  const getLifeProgressPercentage = () => {
    return Math.min((character.age / 80) * 100, 100);
  };

  const getLifeProgressColor = () => {
    const percentage = getLifeProgressPercentage();
    if (percentage < 25) return 'from-green-400 to-blue-500';
    if (percentage < 50) return 'from-blue-400 to-purple-500';
    if (percentage < 75) return 'from-purple-400 to-orange-500';
    return 'from-orange-400 to-red-500';
  };

  const getRecentEvents = () => {
    return character.majorLifeEvents.slice(-5).reverse();
  };

  const getAchievementCount = () => {
    return character.achievements.filter(a => a.unlocked).length;
  };

  const getTotalAchievementPoints = () => {
    return character.achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <User className="h-8 w-8 text-white" />
                </div>
                {character.age >= 80 && (
                  <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{character.name}</h1>
                <div className="flex items-center space-x-3 mt-1">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLifeStageColor(character.lifeStage)}`}>
                    {character.lifeStage}
                  </span>
                  <span className="text-gray-600">Age {character.age}</span>
                  <span className="text-gray-600">• {character.gender}</span>
                  <span className="text-gray-600">• {character.livingLocation}</span>
                  {getAchievementCount() > 0 && (
                    <span className="flex items-center text-yellow-600">
                      <Trophy className="h-4 w-4 mr-1" />
                      {getAchievementCount()} achievements ({getTotalAchievementPoints()} pts)
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Life Progress</div>
              <div className="text-2xl font-bold text-gray-800 mb-2">{character.age}/80</div>
              <div className="w-32 bg-gray-200 rounded-full h-3">
                <div 
                  className={`bg-gradient-to-r ${getLifeProgressColor()} h-3 rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${getLifeProgressPercentage()}%` }}
                ></div>
              </div>
              {character.age >= 80 && (
                <div className="text-sm text-green-600 font-medium mt-1">Life Complete! 🎉</div>
              )}
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-lg p-2 mb-6">
          <div className="flex space-x-2">
            {[
              { id: 'overview', label: 'Overview', icon: User },
              { id: 'events', label: 'Life Events', icon: Calendar },
              { id: 'stats', label: 'Detailed Stats', icon: TrendingUp },
              { id: 'details', label: 'Hobbies & Skills', icon: Activity }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedTab === tab.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedTab === 'overview' && (
          <>
            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {Object.entries(character.stats).map(([key, value]) => (
                <div key={key} className="bg-white rounded-xl shadow-lg p-4 border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-gray-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">{value}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${
                        value >= 70 ? 'bg-green-500' : value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                  {value >= 80 && (
                    <div className="flex items-center text-green-600 text-xs mt-1">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Excellent
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Education */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <GraduationCap className="h-6 w-6 text-blue-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Education</h2>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500">Current Level:</span>
                    <div className="text-lg font-medium text-gray-800">{character.education.currentLevel}</div>
                  </div>
                  {character.education.currentSchool && (
                    <div>
                      <span className="text-sm text-gray-500">School:</span>
                      <div className="text-lg font-medium text-gray-800">{character.education.currentSchool}</div>
                    </div>
                  )}
                  {character.education.gpa > 0 && (
                    <div>
                      <span className="text-sm text-gray-500">GPA:</span>
                      <div className="flex items-center space-x-2">
                        <div className="text-lg font-medium text-gray-800">{character.education.gpa.toFixed(1)}</div>
                        {character.education.gpa >= 80 && (
                          <div className="flex items-center text-green-600 text-sm">
                            <Star className="h-4 w-4 mr-1" />
                            Outstanding
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Career */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <Briefcase className="h-6 w-6 text-green-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Career</h2>
                </div>
                <div className="space-y-3">
                  {localCharacter.career.unemployed ? (
                    <div className="text-lg font-medium text-gray-500">Unemployed</div>
                  ) : localCharacter.career.jobTitle === 'Sports Manager' ? (
                    <div>
                      <span className="text-sm text-gray-500">Job Title:</span>
                      <div className="text-lg font-medium text-gray-800">{localCharacter.career.jobTitle}</div>
                      <div className="mt-4">
                        <SportsManagerGame character={localCharacter} onCharacterUpdate={setLocalCharacter} />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <span className="text-sm text-gray-500">Job Title:</span>
                        <div className="text-lg font-medium text-gray-800">{localCharacter.career.jobTitle}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Industry:</span>
                        <div className="text-lg font-medium text-gray-800">{localCharacter.career.industry}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Salary:</span>
                        <div className="text-lg font-medium text-gray-800">{formatCurrency(localCharacter.career.salary)}</div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">Performance:</span>
                        <div className="flex items-center space-x-2">
                          <div className="text-lg font-medium text-gray-800">{localCharacter.career.performance}%</div>
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                localCharacter.career.performance >= 70 ? 'bg-green-500' : 
                                localCharacter.career.performance >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${localCharacter.career.performance}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Finances */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <DollarSign className="h-6 w-6 text-yellow-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Finances</h2>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500">Bank Balance:</span>
                    <div className="text-lg font-medium text-gray-800">{formatCurrency(character.finances.bankBalance)}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Weekly Income:</span>
                    <div className="text-lg font-medium text-green-600">{formatCurrency(character.finances.weeklyIncome)}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Weekly Expenses:</span>
                    <div className="text-lg font-medium text-red-600">{formatCurrency(character.finances.weeklyExpenses)}</div>
                  </div>
                  {character.finances.bankBalance > 10000 && (
                    <div className="flex items-center text-green-600 text-sm">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Financially Secure
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Traits and Recent Events */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Traits */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <Heart className="h-6 w-6 text-red-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Personality Traits</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {character.traits.coreTraits.map((trait, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gradient-to-r from-red-100 to-pink-100 text-red-800 rounded-full text-sm font-medium"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recent Life Events */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <Calendar className="h-6 w-6 text-purple-500 mr-2" />
                  <h2 className="text-xl font-bold text-gray-800">Recent Life Events</h2>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {getRecentEvents().length > 0 ? (
                    getRecentEvents().map((event, index) => (
                      <div key={index} className="flex items-start space-x-2 p-2 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700">{event}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500 text-sm">No major events yet...</div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {selectedTab === 'events' && (
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-6">
              <Calendar className="h-6 w-6 text-purple-500 mr-2" />
              <h2 className="text-xl font-bold text-gray-800">Complete Life Timeline</h2>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {character.majorLifeEvents.length > 0 ? (
                character.majorLifeEvents.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-sm text-gray-700">{event}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Your life story is just beginning...</p>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedTab === 'stats' && (
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center mb-6">
              <TrendingUp className="h-6 w-6 text-blue-500 mr-2" />
              <h2 className="text-xl font-bold text-gray-800">Detailed Statistics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(character.stats).map(([key, value]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-800 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <span className="text-2xl font-bold text-gray-800">{value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-500 ${
                        value >= 70 ? 'bg-green-500' : value >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    {value >= 80 ? 'Exceptional' : value >= 60 ? 'Good' : value >= 40 ? 'Average' : 'Needs Improvement'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedTab === 'details' && (
          <div className="space-y-6">
            {/* Hobbies */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <Activity className="h-6 w-6 text-green-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Hobbies & Interests</h2>
              </div>
              {character.hobbies.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {character.hobbies.map((hobby, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-800 mb-2">{hobby.name}</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Skill Level:</span>
                          <span className="font-medium">{hobby.skillLevel}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Enjoyment:</span>
                          <span className="font-medium">{hobby.enjoyment}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time Spent:</span>
                          <span className="font-medium">{hobby.timeSpent}h/week</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-500 text-center py-8">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No hobbies yet...</p>
                </div>
              )}
            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <Target className="h-6 w-6 text-blue-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Skills & Abilities</h2>
              </div>
              {character.skills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {character.skills.map((skill, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">{skill.name}</h3>
                        <span className="text-sm text-gray-500 capitalize">{skill.category}</span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Level:</span>
                          <span className="font-medium">{skill.level}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Experience:</span>
                          <span className="font-medium">{skill.experience}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-500 text-center py-8">
                  <Target className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No skills yet...</p>
                </div>
              )}
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <Trophy className="h-6 w-6 text-yellow-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-800">Achievements</h2>
                <span className="ml-auto text-sm text-gray-500">
                  {getAchievementCount()}/{character.achievements.length} Unlocked
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {character.achievements.map((achievement, index) => (
                  <div key={index} className={`rounded-lg p-4 border-2 ${
                    achievement.unlocked 
                      ? 'bg-yellow-50 border-yellow-200' 
                      : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-800">{achievement.name}</h3>
                      {achievement.unlocked && (
                        <Trophy className="h-4 w-4 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500 capitalize">{achievement.category}</span>
                      <span className="font-medium">{achievement.points} pts</span>
                    </div>
                    {achievement.unlocked && achievement.unlockedAt && (
                      <div className="text-xs text-green-600 mt-1">
                        Unlocked at age {achievement.unlockedAt}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
