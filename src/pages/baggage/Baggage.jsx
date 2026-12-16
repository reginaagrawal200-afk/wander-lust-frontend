import React, { useEffect, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import api from "../../api/axios";
import { formatDate } from "../../lib/utils";
import { toast } from "../../components/ui/toast";

const Baggage = () => {
  const [trips, setTrips] = useState([]);
  const [dependancy, setDependency] = useState(0);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await api.get("/trip");
        setTrips(response.data);
      } catch (error) {
        toast.add({
          title: "Error while fetching trips",
          status: "error",
        });
        console.log(error);
      }
    };

    fetchTrips();
  }, [dependancy]);

  return (
    <div className="px-20 py-24 bg-purple-100">
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Select a trip to view baggage</CardTitle>
          <CardDescription>
            Click view baggage button to show baggages of this trip.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-3 gap-6">
            {trips.length == 0 ? (
              <div className="text-3xl font-semibold text-center py-20">
                You do not have any trips to show. Create a new trip first.
              </div>
            ) : (
              trips.map((trip) => {
                return (
                  <Card key={trip._id}>
                    <CardHeader className="border-b">
                      <CardTitle>{trip.title}</CardTitle>
                      <CardDescription>
                        {formatDate(trip.startDate)} -{" "}
                        {formatDate(trip.endDate)}{" "}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>Budget: Rs. {trip.budget.total}</p>
                      <p>Spent: Rs. {trip.budget.spent}</p>
                      <p>Destinations: {trip.destinations.join(", ")}</p>
                    </CardContent>
                    <CardFooter>
                      <a className="w-full" href={`/baggage/${trip._id}`}>
                        <Button className="w-full">View Baggage</Button>
                      </a>
                    </CardFooter>
                  </Card>
                );
              })
            )}
          </div>
        </CardContent>

        <CardFooter>
          <p className="text-gray-500">Total trips: {trips.length}</p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Baggage;
