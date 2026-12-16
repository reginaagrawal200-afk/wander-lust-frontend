import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { toast } from "../../components/ui/toast";
import ExpenseForm from "../../components/common/ExpenseForm";
import TripInfo from "../../components/common/TripInfo";
import InviteForm from "../../components/common/InviteForm";

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tripData, setTripData] = React.useState(null);

  const [dependency, setDependency] = React.useState(0);

  useEffect(() => {
    const fetchTrip = async () => {
      const response = await api.get(`/trip/${id}`);

      setTripData(response.data);
    };

    fetchTrip();
  }, [dependency]);

  const onDelete = async () => {
    try {
      const response = await api.delete(`/trip/${id}`);

      if (response.status === 200) {
        toast.add({ type: "success", message: "Trip deleted successfully" });
        navigate("/trips");
      } else {
        toast.add({ type: "error", message: "Error deleting trip." });
        console.log(response);
      }
    } catch (error) {
      toast.add({
        type: "error",
        message: error.message || "Error deleting trip",
      });
      console.log(error);
    }
  };

  if (!tripData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="px-20 py-8 flex gap-4">
      <Card className="w-3/4">
        <TripInfo trip={tripData} />
      </Card>

      <div className="w-1/4 space-y-2">
        <Card>
          <CardHeader>
            <CardTitle>Manage Trip</CardTitle>
          </CardHeader>

          <CardContent>
            <Button
              onClick={() => {
                navigate(`/trips/${id}/edit`);
              }}
              className="w-full bg-blue-700"
            >
              Edit
            </Button>
            <Button onClick={onDelete} className="w-full bg-red-700 mt-2">
              Delete
            </Button>
          </CardContent>
        </Card>

        <ExpenseForm tripData={tripData} setDependency={setDependency} />

        <InviteForm tripId={tripData._id} />
      </div>
    </div>
  );
};

export default TripDetails;
