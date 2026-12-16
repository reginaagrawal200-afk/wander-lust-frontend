import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Calendar,
  Clock,
  DollarSign,
  Edit,
  MapPin,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { useNavigate } from "react-router-dom";
import { formatDate } from "../../lib/utils";

const TripInfo = ({ trip }) => {
  const navigate = useNavigate();

  const calculateDaysUntilTrip = () => {
    if (!trip) return 0;
    const today = new Date();
    const startDate = new Date(trip.startDate);
    const diffTime = startDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  const calculateTripDuration = () => {
    if (!trip) return 0;
    const startDate = new Date(trip.startDate);
    const endDate = new Date(trip.endDate);
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getBudgetProgress = () => {
    if (!trip) return 0;
    return (trip.budget.spent / trip.budget.total) * 100;
  };

  const getRemainingBudget = () => {
    if (!trip) return 0;
    return trip.budget.total - trip.budget.spent;
  };

  const daysUntilTrip = calculateDaysUntilTrip();
  const tripDuration = calculateTripDuration();
  const budgetProgress = getBudgetProgress();
  const remainingBudget = getRemainingBudget();

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2">
              {trip.title}
            </CardTitle>
            <CardDescription className="text-lg">
              {trip.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Trip Status */}
        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Clock className="h-6 w-6 text-blue-600" />
            <div>
              <p className="font-semibold text-blue-900">
                {daysUntilTrip > 0
                  ? `${daysUntilTrip} days until departure`
                  : daysUntilTrip === 0
                    ? "Departing today!"
                    : "Trip in progress"}
              </p>
              <p className="text-sm text-blue-700">{tripDuration} day trip</p>
            </div>
          </div>
          <Badge variant={daysUntilTrip > 0 ? "secondary" : "default"}>
            {daysUntilTrip > 0
              ? "Upcoming"
              : daysUntilTrip === 0
                ? "Today"
                : "Active"}
          </Badge>
        </div>

        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-4 border rounded-lg">
            <Calendar className="h-6 w-6 text-green-600" />
            <div>
              <p className="font-semibold">Start Date</p>
              <p className="text-gray-600">{formatDate(trip.startDate)}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 border rounded-lg">
            <Calendar className="h-6 w-6 text-red-600" />
            <div>
              <p className="font-semibold">End Date</p>
              <p className="text-gray-600">{formatDate(trip.endDate)}</p>
            </div>
          </div>
        </div>

        {/* Destinations */}
        <div className="border-b-2 pb-8">
          <div className="flex items-center space-x-2 mb-3">
            <MapPin className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold">Destinations</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {trip.destinations.map((destination, index) => (
              <Badge key={index} variant="outline" className="px-3 py-1">
                {destination}
              </Badge>
            ))}
          </div>
        </div>

        {/* Budget Overview */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <DollarSign className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-semibold">Budget Overview</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">
                ${trip.budget.total}
              </p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600">Spent</p>
              <p className="text-2xl font-bold text-red-600">
                ${trip.budget.spent}
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Remaining</p>
              <p className="text-2xl font-bold text-green-600">
                ${remainingBudget}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Budget Progress</span>
              <span>{budgetProgress.toFixed(1)}%</span>
            </div>
            <Progress value={budgetProgress} className="h-2" />
          </div>
        </div>

        {/* Recent Expenses */}
        {trip.budget.expenses.length > 0 && (
          <div>
            <h4 className="font-semibold mb-3">Recent Expenses</h4>
            <div className="space-y-2">
              {trip.budget.expenses.map((expense, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{expense.name}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(expense.date).toLocaleString()}
                    </p>
                  </div>
                  <p className="font-semibold">${expense.amount}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TripInfo;
