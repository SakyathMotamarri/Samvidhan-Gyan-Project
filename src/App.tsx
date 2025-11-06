import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Progress } from './components/ui/progress';
import { 
  BookOpen, 
  Scale, 
  Users, 
  User, 
  Shield, 
  Gavel,
  Target,
  MessageCircle,
  LogIn,
  LogOut,
  UserPlus,
  BookText,
  MessageSquare,
  Bot
} from 'lucide-react';
import { ConstitutionFramework } from './components/ConstitutionFramework';
import { FundamentalRights } from './components/FundamentalRights';
import { CitizensDuties } from './components/CitizensDuties';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { UserRoles } from './components/UserRoles';
import { NitiChatBot } from './components/NitiChatBot';
import { DiscussionForum } from './components/DiscussionForum';
import { ConstitutionLibrary } from './components/ConstitutionLibrary';
import { AuthModal } from './components/AuthModal';

import { AuthProvider, useAuth } from './contexts/AuthContext';

function AppContent() {
  const { user, progress, signOut, updateProgress } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  // Show login modal on initial load if user is not logged in
  useEffect(() => {
    if (!user) {
      setShowAuthModal(true);
      setAuthMode('signin');
    }
  }, [user]);
  
  const localProgress = (completedSections.length / 5) * 100;

  const userRoleConfig = {
    citizen: { icon: User, color: 'bg-blue-500', label: 'Citizen' },
    educator: { icon: BookOpen, color: 'bg-green-500', label: 'Educator' },
    admin: { icon: Shield, color: 'bg-red-500', label: 'Admin' },
    'legal-expert': { icon: Gavel, color: 'bg-purple-500', label: 'Legal Expert' }
  };

  const currentRole = user ? userRoleConfig[user.role as keyof typeof userRoleConfig] : userRoleConfig.citizen;

  const markSectionComplete = async (sectionId: string) => {
    if (!completedSections.includes(sectionId)) {
      setCompletedSections([...completedSections, sectionId]);
      if (user) {
        const sectionProgress = Math.min(100, (completedSections.length + 1) * 20);
        await updateProgress(sectionId, sectionProgress);
      }
    }
  };

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-green-500 rounded-lg flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl">Samvidhaan Gyan</h1>
                <p className="text-xs text-gray-600">Constitutional Learning Platform</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 ${currentRole.color} rounded-full flex items-center justify-center`}>
                      <currentRole.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm">{user.name}</div>
                      <div className="text-xs text-gray-500">{currentRole.label}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-gray-500" />
                    <Progress value={progress?.averageScore || localProgress} className="w-24" />
                    <span className="text-sm text-gray-600">
                      {Math.round(progress?.averageScore || localProgress)}%
                    </span>
                  </div>
                  <Button variant="outline" size="sm" onClick={signOut}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => openAuthModal('signin')}>
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </Button>
                  <Button size="sm" onClick={() => openAuthModal('signup')}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-orange-100 to-green-100 border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                    <Scale className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="mb-2">
                      Welcome to Constitutional Learning
                    </h2>
                    <p className="text-gray-600">
                      Explore the Indian Constitution with interactive learning modules designed for your role as a {currentRole.label.toLowerCase()}.
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl text-orange-600">
                    {user ? progress?.totalQuizzes || 0 : 0}
                  </div>
                  <div className="text-sm text-gray-600">Quizzes Completed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="framework" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
            <TabsTrigger value="framework">
              <BookOpen className="w-4 h-4 mr-2" />
              Framework
            </TabsTrigger>
            <TabsTrigger value="rights">
              <Scale className="w-4 h-4 mr-2" />
              Rights
            </TabsTrigger>
            <TabsTrigger value="duties">
              <Users className="w-4 h-4 mr-2" />
              Duties
            </TabsTrigger>
            <TabsTrigger value="library">
              <BookText className="w-4 h-4 mr-2" />
              Library
            </TabsTrigger>
            <TabsTrigger value="quiz">
              <Target className="w-4 h-4 mr-2 text-amber-500" />
              Quiz
            </TabsTrigger>
            <TabsTrigger value="roles">
              <Users className="w-4 h-4 mr-2" />
              Roles
            </TabsTrigger>
            <TabsTrigger value="forum">
              <MessageSquare className="w-4 h-4 mr-2" />
              Forum
            </TabsTrigger>
            <TabsTrigger value="chatbot">
              <Bot className="w-4 h-4 mr-2" />
              Niti Bot
            </TabsTrigger>
          </TabsList>

          <TabsContent value="framework">
            <ConstitutionFramework />
          </TabsContent>

          <TabsContent value="rights">
            <FundamentalRights />
          </TabsContent>

          <TabsContent value="duties">
            <CitizensDuties />
          </TabsContent>

          <TabsContent value="library">
            <ConstitutionLibrary />
          </TabsContent>

          <TabsContent value="quiz">
            <InteractiveQuiz />
          </TabsContent>

          <TabsContent value="roles">
            <UserRoles />
          </TabsContent>

          <TabsContent value="forum">
            <DiscussionForum />
          </TabsContent>

          <TabsContent value="chatbot">
            <NitiChatBot />
          </TabsContent>
        </Tabs>
      </div>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        mode={authMode}
        canClose={!!user}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
