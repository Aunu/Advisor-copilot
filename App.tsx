import { ClientProfile } from "./components/ClientProfile";
import { MarketRisksTile } from "./components/tiles/MarketRisksTile";
import { PortfolioAnalysisTile } from "./components/tiles/PortfolioAnalysisTile";
import { PersonalRemindersTile } from "./components/tiles/PersonalRemindersTile";
import { ClientSummaryTile } from "./components/tiles/ClientSummaryTile";
import { MeetingTopicsTile } from "./components/tiles/MeetingTopicsTile";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Clock, Users, Calendar } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Client Profile Header */}
      <ClientProfile />
      
      {/* Call Preparation Status Bar */}
      <Card className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-sm">Next Call: Today 2:00 PM</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-muted-foreground">45 min prep time</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="default" className="bg-green-600">Ready to Call</Badge>
              <span className="text-sm text-muted-foreground">6/6 areas reviewed</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Intelligent Tile Layout - Optimized for Quick Consumption */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Column - High Impact Items */}
        <div className="space-y-6">
          <div className="text-sm font-medium text-muted-foreground mb-3 flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span>IMMEDIATE ATTENTION</span>
          </div>
          <PersonalRemindersTile />
          <MarketRisksTile />
        </div>

        {/* Analysis Column - Portfolio Information */}
        <div className="space-y-6">
          <div className="text-sm font-medium text-muted-foreground mb-3 flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>PORTFOLIO ANALYSIS</span>
          </div>
          <ClientSummaryTile />
          <PortfolioAnalysisTile />
        </div>

        {/* Action Column - Meeting Preparation */}
        <div className="space-y-6">
          <div className="text-sm font-medium text-muted-foreground mb-3 flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>CALL PREPARATION</span>
          </div>
          <MeetingTopicsTile />
        </div>
      </div>

      {/* Quick Navigation Footer */}
      <div className="mt-8 p-4 rounded-lg border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Call Readiness:</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm text-green-600">All systems ready</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Users className="h-3 w-3" />
            <span>Last updated: 2 minutes ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}